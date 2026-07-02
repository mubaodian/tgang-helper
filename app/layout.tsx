import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/ui/NavBar";

export const metadata: Metadata = {
  title: "提肛助手 - 科学盆底肌训练",
  description: "帮助您科学有效地进行盆底肌训练，改善健康状况",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body className="max-w-md mx-auto min-h-screen">
        <main className="pb-16">{children}</main>
        <NavBar />
      </body>
    </html>
  );
}
