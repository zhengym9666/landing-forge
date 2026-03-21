import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LandingForge - AI Landing Page Generator",
  description: "Generate High-Converting Landing Pages in 30 Seconds",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
      </body>
    </html>
  );
}
