import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"], display: 'swap' });

export const metadata: Metadata = {
  title: "OrchestratorAI | NGO Command Center",
  description: "AI-Powered NGO Resource Orchestrator Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-[var(--background)] text-[var(--foreground)] antialiased h-screen flex overflow-hidden`}
      >
        <Sidebar />
        <main className="flex-1 h-full overflow-y-auto w-full p-4 md:p-8 lg:px-12 bg-gradient-to-br from-[#060b13] to-[#0a1120]">
          {children}
        </main>
      </body>
    </html>
  );
}
