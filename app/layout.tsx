import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const base = process.env.PREVIEW_EXPORT === "1" ? "/pa-uc-system" : "";

export const metadata: Metadata = {
  title: "PA - UC Benefits Portal",
  description: "A redesign of Pennsylvania's unemployment compensation system.",
  icons: {
    icon: [
      { url: `${base}/favicon.ico`, sizes: "48x48" },
      { url: `${base}/li-icon.svg`, type: "image/svg+xml" },
    ],
    apple: `${base}/apple-touch-icon.png`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-V860QR9DCR"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-V860QR9DCR');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
