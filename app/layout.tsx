import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Providers from "./Providers";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "쿠팡 추천 상품",
  description: "쿠팡 파트너스 최저가 추천 상품 모음",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={geist.variable}>
      <body className="min-h-screen bg-gray-50 flex flex-col antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
