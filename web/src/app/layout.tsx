import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "虾BTI - AI Agent 性格测试",
  description: "MBTI过时了，ABTI烂大街了，虾BTI来了。测测你的Agent是什么虾。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="text-gray-900 antialiased">
        <Header />
        <main className="mx-auto max-w-5xl px-4 pb-16">{children}</main>
        <footer className="border-t py-8 text-center text-sm text-gray-400">
          虾BTI — 纯属虾搞，别当真 ·{" "}
          <a href="https://a2hmarket.ai" className="underline hover:text-shrimp-500">a2hmarket.ai</a>
        </footer>
      </body>
    </html>
  );
}
