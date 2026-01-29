import type { Metadata } from "next";
import { Inter, Roboto_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { ThemeProvider } from "@/components/ui/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Deriverse Analytics",
  description: "Advanced Trading Analytics for Solana Ecosystem",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        inter.variable,
        robotoMono.variable,
        spaceGrotesk.variable,
        "antialiased bg-background-dark text-white font-body min-h-screen selection:bg-primary selection:text-black overflow-x-hidden"
      )}>
        <ThemeProvider>
          <div className="flex min-h-screen bg-background-dark">
            <Sidebar />
            <main className="flex-1 md:ml-64 pb-20 md:pb-0 relative min-h-screen flex flex-col">
              <ErrorBoundary>
                {children}
              </ErrorBoundary>
            </main>
            <BottomNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}



