import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "./components/Navbar";
import { CustomCursor } from "./components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space" 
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
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <Providers>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}