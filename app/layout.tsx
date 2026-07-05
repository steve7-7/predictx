import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import DashboardLayoutClient from "./components/DashboardLayoutClient";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FootyPredict - Football Predictions Dashboard",
  description: "Advanced Football Predictions Dashboard providing accurate match predictions, statistics, and analysis.",
  keywords: "football, predictions, soccer, statistics, dashboard, odds, analysis, footypredict",
  authors: [{ name: "FootyPredict" }],
  openGraph: {
    title: "FootyPredict - Football Predictions Dashboard",
    description: "Advanced Football Predictions Dashboard providing accurate match predictions, statistics, and analysis.",
    url: "https://footypredict.app/",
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
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans`}>
        <AuthProvider>
          <DashboardLayoutClient>{children}</DashboardLayoutClient>
        </AuthProvider>
      </body>
    </html>
  );
}
