import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ahmad Akhtar | Portfolio",
  description: "Modern software developer and ML enthusiast portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body 
        className={`${inter.className} bg-zinc-950 text-zinc-200 antialiased selection:bg-cyan-500/30`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}