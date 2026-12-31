import { Geist, Geist_Mono } from "next/font/google";
import { LucideProvider } from "lucide-react";
import Toaster from "@/components/ui/Toaster";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DevMentor AI",
  description: "Your AI-powered developer learning companion.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LucideProvider size={20} strokeWidth={1.75} className="shrink-0">
          <AuthProvider>{children}</AuthProvider>
          <Toaster />
        </LucideProvider>
      </body>
    </html>
  );
}
