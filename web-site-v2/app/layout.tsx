import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Noto_Sans_JP, Zen_Old_Mincho } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// 日本語グリフを含めるため preload を無効化（全スライスを配信）
const mincho = Zen_Old_Mincho({
  weight: ["400", "700"],
  preload: false,
  display: "swap",
  variable: "--font-mincho",
});
const sans = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["野村書道教室", "習字教室", "書道教室", "習い事", "関西"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#043c78",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.GA_ID;
  return (
    <html lang="ja" className={`${mincho.variable} ${sans.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
