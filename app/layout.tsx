import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "./components/Navbar";
import { CustomCursor } from "./components/CustomCursor";
import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Kaushik Das | Full Stack Engineer",
  description: "Full Stack Software Engineer specializing in React, Node.js, Three.js, and scalable web applications.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "Three.js", "TypeScript"],
  authors: [{ name: "Kaushik Das" }],
  openGraph: {
    title: "Kaushik Das | Full Stack Engineer",
    description: "Building immersive digital experiences with modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${cormorant.variable} font-sans`}>
        <Providers>
          <Preloader />
          <ScrollProgress />
          <div className="film-grain" aria-hidden="true" />
          <div className="film-vignette" aria-hidden="true" />
          <div className="letterbox-top" aria-hidden="true" />
          <div className="letterbox-bottom" aria-hidden="true" />
          <CustomCursor />
          <Navbar />
          <main className="relative">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
