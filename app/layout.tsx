import type { Metadata } from "next";
import { Kanit, Outfit } from "next/font/google";
import "../src/styles/globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: "800", // only ExtraBold is used (title + drawer links): one font file fewer
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "NITRO Energy Drink",
  description: "NITRO energy drink: zero sugar, full flavour.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${kanit.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        suppressContentEditableWarning
        className="min-h-full flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
