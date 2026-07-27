import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ProgressProvider } from "@/lib/progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "J.P. Morgan Credit Risk Interview Playbook — Ashish Kumar Bajoria",
  description:
    "Personal interview preparation dashboard for the J.P. Morgan Wholesale Credit Risk (IB) and Private Bank Credit Risk Summer Internship 2026 programs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F6EAC9]">
        <ProgressProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 min-w-0">
              <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 pb-10 lg:pt-12 lg:pb-12">{children}</div>
            </main>
          </div>
        </ProgressProvider>
      </body>
    </html>
  );
}
