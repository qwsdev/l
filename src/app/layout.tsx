import type { Metadata } from "next";
import { Archivo, Space_Grotesk, Geist_Mono } from "next/font/google";
import { ChromeCursor } from "@/components/ChromeCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "qws — Программист и веб-дизайнер",
  description:
    "Портфолио qws. Сайты, Telegram-боты, брендинг, AI-автоматизация. Программист и веб-дизайнер.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${archivo.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink">
        <div className="grain" aria-hidden="true" />
        <ChromeCursor />
        <LoadingScreen>
          <LocaleProvider>{children}</LocaleProvider>
        </LoadingScreen>
      </body>
    </html>
  );
}
