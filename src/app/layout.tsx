import type { Metadata } from "next";
import { Inter, VT323 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: "마인크래프트 AI 맵 생성기",
  description: "AI를 활용하여 마인크래프트 맵과 데이터팩을 쉽게 생성하세요. 교육용 과학 실험, RPG, 서바이벌, 타워 디펜스 등 다양한 컨셉을 지원합니다.",
  keywords: ["마인크래프트", "맵 생성기", "데이터팩", "AI", "교육", "게임"],
  authors: [{ name: "Minecraft Map Generator" }],
  openGraph: {
    title: "마인크래프트 AI 맵 생성기",
    description: "AI로 마인크래프트 맵을 손쉽게 만들어보세요",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body
        className={`${inter.variable} ${vt323.variable} font-sans bg-gray-900 text-white antialiased`}
      >
        <div className="min-h-screen gradient-bg">
          {children}
        </div>
      </body>
    </html>
  );
}
