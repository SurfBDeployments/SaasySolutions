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
  title: {
    default: 'SaaSy Solutions',
    template: '%s | SaaSy Solutions',
  },
  description:
    'Plug-and-play SaaS financial analytics, Contextual Intelligence (News & Weather APIs), and RevOps agency services for growing teams.',
  keywords: [
    'SaaS analytics',
    'GraphQL DataGrid',
    'MRR and Churn',
    'EBIT ratios',
    'Contextual Intelligence API',
    'Weather API',
    'RevOps agency',
  ],
  openGraph: {
    title: 'SaaSy Solutions',
    description:
      'Live financial dashboards, News & Weather API overlays, and hands-on RevOps & growth execution.',
    type: 'website',
  },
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









