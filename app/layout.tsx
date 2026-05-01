import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cupertino Auto Tech — Honest Auto Repair Since Day One",
  description:
    "Trusted auto repair in Cupertino, CA. 4.8★ on Google. Fair pricing, honest diagnostics, and a team that treats you like family. Call (408) 777-8579.",
  openGraph: {
    title: "Cupertino Auto Tech — Honest Auto Repair Since Day One",
    description:
      "Trusted auto repair in Cupertino, CA. 4.8★ on Google. Fair pricing, honest diagnostics, and a team that treats you like family. Call (408) 777-8579.",
    url: "https://cupertino-auto-tech.vercel.app",
    siteName: "Cupertino Auto Tech",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cupertino Auto Tech — Honest Auto Repair Since Day One",
    description:
      "Trusted auto repair in Cupertino, CA. 4.8★ on Google. Fair pricing, honest diagnostics, and a team that treats you like family. Call (408) 777-8579.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
