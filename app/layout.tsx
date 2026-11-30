import type { Metadata } from "next";
import { Kanit, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cursive = Cormorant_Garamond({
  variable: "--font-cursive",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bharat Nanda — AI Engineer & Full Stack Developer",
  description:
    "AI Engineer & Full Stack Developer building scalable, intelligent systems.",
  keywords: [
    "Bharat Nanda",
    "AI Engineer",
    "Full Stack Developer",
    "Next.js",
    "FastAPI",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Bharat Nanda" }],
  openGraph: {
    title: "Bharat Nanda — AI Engineer & Full Stack Developer",
    description:
      "AI Engineer & Full Stack Developer building scalable, intelligent systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Nanda — AI Engineer & Full Stack Developer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${kanit.variable} ${inter.variable} ${cursive.variable}`}>
      <body className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans">
        <div id="root" className="min-h-screen bg-[#0C0C0C]">
          {children}
        </div>
      </body>
    </html>
  );
}
