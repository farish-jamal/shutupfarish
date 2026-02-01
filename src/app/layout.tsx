import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ChatBot from "@/components/ChatBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Farish Jamal | Full Stack Engineer",
  description: "Portfolio of Farish Jamal, a Full Stack Engineer specializing in scalable web applications, backend systems, and AI integrations. Experienced with Node.js, React, Next.js, and MongoDB.",
  keywords: ["Farish Jamal", "Full Stack Developer", "Backend Engineer", "Web Developer", "Node.js", "React", "Next.js", "JavaScript", "TypeScript", "Portfolio"],
  icons: {
    icon: "/download.jpg",
    apple: "/download.jpg",
  },
  openGraph: {
    title: "Farish Jamal | Full Stack Engineer",
    description: "Full Stack Engineer building scalable systems and AI-powered applications.",
    url: "https://shutupfarish.vercel.app/",
    siteName: "Farish Jamal Portfolio",
    images: [
      {
        url: "/download.jpg",
        width: 800,
        height: 600,
        alt: "Farish Jamal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farish Jamal | Full Stack Engineer",
    description: "Full Stack Engineer building scalable systems and AI-powered applications.",
    images: ["/download.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
