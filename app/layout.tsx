import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../app/ui/globals.css";
import StoreProvider from './StoreProvider';
import SaaSyChatWidget from "./components/chatwidget";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SaaSy Solutions",
  description: "Working for you, with you. SaaSy Solutions Team is here to help you succeed with your B2b needs. We are a team of experts in the field of IT, Sales and Marketing and we are here to help you achieve your goals. Whether you need help with IT, API, AI Development, content marketing, or any other aspect of marketing, we are here to help. Contact us today to learn more about how we can help you succeed.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <StoreProvider>

          <main className="flex-1">{children}</main>
          <SaaSyChatWidget />
        </StoreProvider>
      </body>
    </html>
  );
}









