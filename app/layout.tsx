import "./globals.css";

import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import Providers from "./Providers";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata = {
  title: "QR Code Manager · Sea-Watch",
  description: "Create and manage Sea-Watch QR codes and track their scans",
  icons: { icon: "/sea-watch-logo.svg" }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
