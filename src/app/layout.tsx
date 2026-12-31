import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next"
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ChatAssistant } from "@/components/ChatAssistant";
import { SiteNav } from "@/components/SiteNav";
import LenisProvider from "@/components/providers/lenis-provider";

// Bundled rather than fetched, so a build never depends on Google Fonts answering
const interTight = localFont({
  src: "./fonts/InterTight-latin.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhruvitnavadiya.vercel.app"),
  title: {
    default: "Dhruvit Navadiya | AI Automation Engineer",
    template: "%s | Dhruvit Navadiya",
  },
  description:
    "Freelance AI automation engineer building agentic systems, warehouse and finance automation for e-commerce and 3PL teams. See 22 projects.",
  authors: [{ name: "Dhruvit Navadiya" }],
  // The share image comes from src/app/opengraph-image.png
  openGraph: {
    title: "Dhruvit Navadiya | AI Automation Engineer",
    description:
      "Agentic systems, warehouse and finance automation for e-commerce and 3PL teams.",
    type: "website",
    url: "/",
    siteName: "Dhruvit Navadiya",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${interTight.variable} antialiased`}
      >
        <LenisProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-3">
              Skip to content
            </a>
            <SiteNav />
            {children}
            <ChatAssistant />
            <Toaster />
          </ThemeProvider>
        </LenisProvider>
        <Analytics/>
      </body>
    </html>
  );
}
