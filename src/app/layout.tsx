import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Loan Eligibility Expert System",
  description: "Elite and Epic Loan Evaluation Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-indigo-950 text-white font-sans overflow-x-hidden`} >
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow pt-20 px-6 sm:px-12 pb-12">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
