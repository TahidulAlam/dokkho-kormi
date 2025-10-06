import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/lib/providers/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const solaimaniLipiNormal = localFont({
  src: "../../public/fonts/SolaimanLipi_normal.woff2",
  display: "swap",
  variable: "--solaimaniLipi_normal",
});
const solaimaniLipiBold = localFont({
  src: "../../public/fonts/SOLAIMANLIPI_BOLD.woff2",
  display: "swap",
  variable: "--solaimaniLipi_normal",
});
export const metadata: Metadata = {
  title: "Dokkho Kormi",
  description: "Kormo O Kormi ekhanei",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth  md:scroll-auto">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${solaimaniLipiNormal.className} ${solaimaniLipiBold.className} antialiased`}
        // suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
