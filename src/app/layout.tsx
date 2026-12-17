import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { intro, person } from "@/data/content";
import "./globals.css";

const body = Sofia_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: `${person.name}, MERN stack developer`,
  description: `${person.role} in ${person.city}. ${intro}`,
};

export const viewport: Viewport = { themeColor: "#0d0806" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
