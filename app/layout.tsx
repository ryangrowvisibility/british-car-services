import type { Metadata } from "next";
import { Spectral, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://british-car-services.vercel.app"),
  title: "British Car Services — Sacramento's Land Rover & Jaguar Specialists Since 1990",
  description:
    "Sacramento's British and European auto repair specialists since 1990. Land Rover, Jaguar and vintage British car expertise — dealer-grade work, honest pricing, 4.9 stars across 113 reviews.",
  openGraph: {
    title: "British Car Services — Sacramento's British Car Specialists Since 1990",
    description:
      "Land Rover, Jaguar and vintage British car expertise. Dealer-grade work without dealer pricing. 4.9 stars, 113 reviews. 2541 Tower Ave, Sacramento.",
    type: "website",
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
      className={`${spectral.variable} ${hanken.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
