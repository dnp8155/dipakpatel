import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://dipakpatel.site"),
  title: {
    default: "Dipak Patel - Full Stack Developer",
    template: "%s - Dipak Patel",
  },
  description:
    "Portfolio of Dipak Patel, a full-stack developer building modern web apps, APIs, e-commerce experiences and client projects.",
  keywords: ["Dipak Patel", "Full Stack Developer", "React", "Next.js", "Portfolio"],
  openGraph: {
    type: "website",
    title: "Dipak Patel - Full Stack Developer",
    description: "Portfolio of a full-stack web developer.",
    url: "https://dipakpatel.site",
    siteName: "Dipak Patel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dipak Patel - Full Stack Developer",
    description: "Portfolio of a full-stack web developer.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
