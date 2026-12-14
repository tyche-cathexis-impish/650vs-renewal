import type { Metadata } from 'next'

// お問い合わせページ（page.tsx）は "use client" のためページ内にmetadataを書けない。
// そのため、このレイアウトファイルでページ専用のタイトル・説明文・canonicalを設定する。
// 見た目には影響しない（childrenをそのまま表示するだけ）。
export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: 'ロッコービデオサービスへのお問い合わせ・お見積り依頼はこちら。映像制作・撮影・編集のご相談をお問い合わせフォームまたはLINEで受け付けています。お見積りは無料です。',
  alternates: {
    canonical: 'https://650vs.com/contact',
  },
  openGraph: {
    url: 'https://650vs.com/contact',
    title: 'お問い合わせ | ロッコービデオサービス',
    description: '映像制作に関するご相談・お見積りはお気軽にお問い合わせください。',
    images: [{ url: '/contact_hero.jpg' }],
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
