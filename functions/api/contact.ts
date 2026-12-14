/**
 * お問い合わせフォームの送信を受け付けるサーバー側の処理（Cloudflare Pages Functions）
 * URL: POST /api/contact
 *
 * 迷惑メール対策として、次の順にチェックしてからEmailJSでメールを送信する。
 *   1. ハニーポット（人には見えない入力欄）に入力があればロボットとみなす
 *   2. ページを開いてから3秒以内の送信はロボットとみなす
 *   3. 入力内容の形式チェック（必須項目・長さ・メールアドレスの形）
 *   4. Cloudflare Turnstile によるロボット判定
 *   5. 同じIPアドレスからの送信は48時間に2回まで
 *
 * 秘密の値はコードに書かず、Cloudflare Pages の環境変数・バインディングで設定する。
 *   TURNSTILE_SECRET_KEY : Turnstile のシークレットキー（暗号化して保存）
 *   EMAILJS_PRIVATE_KEY  : EmailJS の Private Key（暗号化して保存）
 *   CONTACT_RATE_LIMIT   : KV 名前空間のバインディング（送信回数の記録用）
 */

// ---- Cloudflare の型（追加パッケージを入れずに済むよう、使う分だけ定義） ----
interface KVNamespaceLike {
  get(key: string): Promise<string | null>
  put(key: string, value: string, options?: { expiration?: number; expirationTtl?: number }): Promise<void>
}

interface Env {
  TURNSTILE_SECRET_KEY?: string
  EMAILJS_PRIVATE_KEY?: string
  CONTACT_RATE_LIMIT?: KVNamespaceLike
}

interface PagesContext {
  request: Request
  env: Env
}

// ---- 設定 ----
// EmailJS の公開用ID（もともとページ上で公開されていた値。秘密情報ではない）
const EMAILJS_PUBLIC_KEY = 'JNPTEfbn-dArUcevm'
const EMAILJS_SERVICE_ID = 'service_uuz9e5e'
const EMAILJS_TEMPLATE_TO_OWNER = 'template_ixcmwdn' // 自分宛て
const EMAILJS_TEMPLATE_AUTO_REPLY = 'template_azdpbmd' // お客様宛て自動返信

const RATE_LIMIT_MAX = 2 // 同じIPから送れる回数
const RATE_LIMIT_WINDOW_SECONDS = 48 * 60 * 60 // 48時間
const MIN_FILL_TIME_MS = 3000 // ページ表示から送信までの最短時間

const MAX_LENGTH = {
  name: 100,
  email: 254,
  company: 200,
  phone: 30,
  services: 300,
  budget: 50,
  deadline: 50,
  message: 5000,
}

type ErrorCode = 'invalid' | 'captcha' | 'rate_limited' | 'server'

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

function fail(error: ErrorCode, status: number): Response {
  return json({ ok: false, error }, status)
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

// IPアドレスを元に戻せない形（HMAC-SHA256）に変換して保存する
async function hashIp(ip: string, key: string): Promise<string> {
  const enc = new TextEncoder()
  const cryptoKey = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(ip))
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
  if (!res.ok) return false
  const data = (await res.json()) as { success?: boolean }
  return data.success === true
}

async function sendEmailJs(templateId: string, params: Record<string, string>, privateKey: string): Promise<boolean> {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: templateId,
      user_id: EMAILJS_PUBLIC_KEY,
      accessToken: privateKey,
      template_params: params,
    }),
  })
  if (!res.ok) {
    console.error('EmailJS error', res.status, await res.text())
  }
  return res.ok
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  // 設定漏れがあれば送信しない（設定ミスに気づけるようにエラーを返す）
  if (!env.TURNSTILE_SECRET_KEY || !env.EMAILJS_PRIVATE_KEY || !env.CONTACT_RATE_LIMIT) {
    console.error('Contact form is not configured: missing env vars or KV binding')
    return fail('server', 500)
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return fail('invalid', 400)
  }

  // 1. ハニーポット：入力があればロボット。成功したふりをして何もしない
  if (str(body.website) !== '') {
    return json({ ok: true })
  }

  // 2. 送信が早すぎる場合もロボットとみなし、成功したふりをする
  const startedAt = Number(body.startedAt)
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return json({ ok: true })
  }

  // 3. 入力内容のチェック
  const params = {
    name: str(body.name),
    email: str(body.email),
    company: str(body.company) || '未記入',
    phone: str(body.phone) || '未記入',
    services: str(body.services) || '未選択',
    budget: str(body.budget) || '未選択',
    deadline: str(body.deadline) || '未選択',
    message: str(body.message),
  }
  if (!params.name || !params.email || !params.message) {
    return fail('invalid', 400)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.email)) {
    return fail('invalid', 400)
  }
  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    if (params[field as keyof typeof params].length > max) {
      return fail('invalid', 400)
    }
  }

  // 4. Turnstile によるロボット判定
  const ip = request.headers.get('CF-Connecting-IP') || ''
  const token = str(body.turnstileToken)
  if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip))) {
    return fail('captcha', 403)
  }

  // 5. 同じIPからの送信回数の制限（48時間に2回まで）
  //    IPアドレスはそのまま保存せず、元に戻せない形に変換して保存する。48時間で自動的に消える。
  const key = 'rl:' + (await hashIp(ip || 'unknown', env.TURNSTILE_SECRET_KEY))
  const nowSec = Math.floor(Date.now() / 1000)
  let record: { count: number; expiresAt: number } = { count: 0, expiresAt: nowSec + RATE_LIMIT_WINDOW_SECONDS }
  const saved = await env.CONTACT_RATE_LIMIT.get(key)
  if (saved) {
    try {
      const parsed = JSON.parse(saved) as { count: number; expiresAt: number }
      if (parsed.expiresAt > nowSec) record = parsed
    } catch {
      // 壊れた記録は無視して新しく数え直す
    }
  }
  if (record.count >= RATE_LIMIT_MAX) {
    return fail('rate_limited', 429)
  }

  // メール送信（自分宛て）
  const sentToOwner = await sendEmailJs(EMAILJS_TEMPLATE_TO_OWNER, params, env.EMAILJS_PRIVATE_KEY)
  if (!sentToOwner) {
    return fail('server', 502)
  }

  // 送信できたら回数を記録（最初の送信から48時間後に自動で消える）
  record.count += 1
  await env.CONTACT_RATE_LIMIT.put(key, JSON.stringify(record), { expiration: record.expiresAt })

  // お客様宛て自動返信（失敗しても、自分宛ては届いているので成功として扱う）
  const sentAutoReply = await sendEmailJs(EMAILJS_TEMPLATE_AUTO_REPLY, params, env.EMAILJS_PRIVATE_KEY)

  return json({ ok: true, autoReplySent: sentAutoReply })
}

// POST 以外は受け付けない
export async function onRequest(): Promise<Response> {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } })
}
