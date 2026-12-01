import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AsciiBackground } from "@/components/ascii-background";

export const metadata: Metadata = {
  metadataBase: new URL("https://b2alpha.io"),
  title: "b2alpha | Personal outbound email from your own Gmail",
  description:
    "b2alpha sends personalized email campaigns from your own Gmail, follows up in the same thread until people reply, and drafts answers a person approves.",
};

const mono = JetBrains_Mono({
  variable: "--font-mono",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${mono.className} antialiased`}>
        <AsciiBackground />{children}</body>
    </html>
  );
}
