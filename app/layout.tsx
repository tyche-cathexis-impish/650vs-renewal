import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://650vs.com'),
  title: {
    default: '茨城県・千葉県の映像制作・動画撮影 | ロッコービデオサービス',
    template: '%s | ロッコービデオサービス'
  },
  description: '茨城県・千葉県全域に対応する映像制作サービスです。企業PR動画、自治体・官公庁の映像、イベント・発表会の撮影を、企画から編集まで一貫してサポート。東京など関東近県もご相談ください。',
  keywords: ['映像制作', '撮影', '編集', 'ビデオ制作', '茨城県', '千葉県', '鹿行地域', 'ロッコー', '映像プロダクション', 'カメラマン', 'ディレクター'],
  authors: [{ name: 'ロッコービデオサービス' }],
  creator: 'ロッコービデオサービス',
  publisher: 'ロッコービデオサービス',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://650vs.com',
    siteName: 'ロッコービデオサービス',
    title: '茨城県・千葉県の映像制作・動画撮影 | ロッコービデオサービス',
    description: '茨城県・千葉県全域に対応する映像制作サービスです。企業PR動画、自治体・官公庁の映像、イベント・発表会の撮影を、企画から編集まで一貫してサポート。東京など関東近県もご相談ください。',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ロッコービデオサービス',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '茨城県・千葉県の映像制作・動画撮影 | ロッコービデオサービス',
    description: '茨城県・千葉県全域に対応する映像制作サービスです。企業PR動画、自治体・官公庁の映像、イベント・発表会の撮影を、企画から編集まで一貫してサポート。東京など関東近県もご相談ください。',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://650vs.com',
  },
  other: {
    'format-detection': 'telephone=no',
  },
  // Google Search Console の所有権確認用（HTMLタグ方式）。確認後も削除しないこと
  verification: {
    google: 'U9JPVvIKcVKcnqdT7GgSZWNOGyS6AAfOArBXfYRH5OA',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased subpixel-antialiased`}
        style={{
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
