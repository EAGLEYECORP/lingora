import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext", "cyrillic", "greek", "vietnamese"], variable: "--font-sans" });
const display = Bebas_Neue({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Lingora: Live inside the story",
  description: "Original series, made from scratch in the language you're learning. Entertainment first, fluency as a side effect.",
  applicationName: "Lingora",
  appleWebApp: { capable: true, title: "Lingora", statusBarStyle: "black-translucent" },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icon.svg`, apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icon.svg` },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
