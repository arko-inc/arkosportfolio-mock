import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Animations from "@/components/Animations";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevX | Web Developer",
  description: "I build exceptional digital experiences that are fast, accessible, and visually appealing. Let's create something amazing together!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 overflow-x-hidden`}>
        <CustomCursor />
        {children}
        <Animations />
      </body>
    </html>
  );
}
