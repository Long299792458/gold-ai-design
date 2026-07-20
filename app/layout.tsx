import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gold AI Design",
  description: "黄金珠宝 AI 设计需求与方案生成 MVP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
