import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CACAO NEGRO | Colombian Single-Origin Bean-to-Bar Chocolate",
  description:
    "Single-origin dark chocolate handmade in Santa Marta, Colombia. Bean-to-bar bars at 72%, 78%, 85%, and 92% cacao. Taste the Sierra Nevada.",
  openGraph: {
    title: "CACAO NEGRO — Colombia. Single Origin. Nothing Else.",
    description:
      "Bean-to-bar dark chocolate from the Sierra Nevada de Santa Marta. Four single-origin expressions: 72%, 78%, 85%, 92%. Handcrafted by eight artisans on marble and copper.",
    url: "https://cacaonegro.com",
    siteName: "CACAO NEGRO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CACAO NEGRO — Colombia. Single Origin. Nothing Else.",
    description:
      "Bean-to-bar dark chocolate from the Sierra Nevada de Santa Marta. Four single-origin expressions handcrafted in Santa Marta, Colombia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased bg-negro text-pergamino">
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
