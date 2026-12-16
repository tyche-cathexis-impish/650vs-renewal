import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Breadcrumbs from "../components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "会社概要・代表紹介",
  description: "ロッコービデオサービス代表 田村秀昭のプロフィール。20年以上の映画・ドラマ制作経験を持つ編集技師・メイキングディレクター。茨城県鹿嶋市を拠点に映像制作サービスを提供。",
  keywords: ["田村秀昭", "映像制作", "編集技師", "メイキングディレクター", "茨城県", "鹿嶋市", "映画制作", "ドラマ制作"],
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "会社概要・代表紹介 | ロッコービデオサービス",
    description: "20年以上の映画・ドラマ制作経験を持つ代表 田村秀昭のプロフィール。編集技師・メイキングディレクターとして200人以上の俳優にインタビュー。",
    images: [
      {
        url: '/Tam.jpg',
        width: 600,
        height: 320,
        alt: '田村秀昭 - ロッコービデオサービス代表',
      }
    ],
  },
  alternates: {
    canonical: 'https://650vs.com/about',
  },
};

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Breadcrumbs className="hidden" />

      {/* ヒーローセクション */}
      <div className="relative w-full overflow-hidden">
        {/* 画像 */}
        <Image
          src="/drone_hero.jpg"
          alt="about us"
          width={1920}
          height={400}
          className="w-full object-cover block"
          style={{
            marginTop: "-30px",
            marginBottom: "-100px",
            height: "400px",
            objectFit: "cover",
          }}
          priority
          quality={85}
        />
        {/* 画像の上に黒フィルターを挿入して暗くする */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* 画像の上に重ねるテキスト */}
        <div className="absolute inset-0 flex items-center py-16 md:py-32 justify-center px-8 md:px-16">
          <div className="text-white text-center">
            <div className="mb-1"></div>
            <h1 className="text-xl md:text-5xl font-bold mb-0 leading-tight drop-shadow-md">
              About ロッコービデオサービス
            </h1>
          </div>
        </div>
      </div>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-normal text-gray-900 mb-6 text-left md:whitespace-nowrap">
              <span className="text-base">代表</span> 田村秀昭{" "}
              <span className="text-lg">Hideaki Tamura</span>
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-left">
              　20年以上、映画・ドラマのスタッフとして活動。
              <br />
              　主に編集技師、メイキング・ディレクター（撮影の裏側の紹介や俳優へのインタビューを収録し映画公開前に宣伝用として使ったり、DVDの特典映像などのコンテンツの企画・撮影・編集などを作る人）などを担当。俳優へのインタビューはのべ200人以上。
              <br />
              　映画・ドラマ以外にも、企業PR動画・プレゼン映像制作・各種イベント撮影と編集・ドキュメンタリー制作など、あらゆる映像コンテンツ制作に携わる。
            </p>
            <p className="text-gray-600 leading-relaxed text-left mb-12">
              　現在は茨城県鹿嶋市に拠点を移し、2021年10月よりロッコービデオサービスを開業。
              <br />
              　映像の分野から地域活性化をサポートする活動を続けている。
              <br />
              <br />
              <a
                href="https://tamulamail.wixsite.com/tamulapastwork-jp"
                target="_blank"
                className="inline-flex items-center text-black hover:text-gray-600 font-semibold text-lg transition-colors"
              >
                主な参加作品
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </p>
          </div>
        </div>

        {/* 3分割画像 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          <div className="h-auto md:h-80">
            <Image
              src="/R0012027.JPG"
              alt="About 1"
              width={600}
              height={320}
              className="w-full h-auto md:h-full object-cover"
              quality={80}
            />
          </div>
          <div className="h-auto md:h-80">
            <Image
              src="/Tam.jpg"
              alt="About 2"
              width={600}
              height={320}
              className="w-full h-auto md:h-full object-cover"
              quality={80}
            />
          </div>
          <div className="h-auto md:h-80">
            <Image
              src="/SoundMixer.jpg"
              alt="Hideaki Tamura"
              width={600}
              height={320}
              className="w-full h-auto md:h-full object-cover"
              quality={80}
            />
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* 著作権表示 */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white transition-colors mr-6"
              >
                プライバシーポリシー
              </Link>
              <Link
                href="/cancellation-policy"
                className="text-gray-400 hover:text-white transition-colors"
              >
                キャンセルポリシー
              </Link>
            </div>
            <p className="text-gray-400">
              © 2022–{new Date().getFullYear()} ロッコービデオサービス All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
