import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/globals.css";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Providers from "./providers";
import { NeonAuthUIProvider } from "@neondatabase/auth/react";
import { authClient } from "@/lib/auth/client";
import { SITE_NAME } from "@/lib/constants";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { Analytics } from "@vercel/analytics/next";
import type { ComponentProps } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://theauditionguidebook.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "A video course for musical theatre performers. Choose and prepare your songs, set your tempo, and collaborate with the audition pianist and panel with confidence. Taught from the accompanist's bench.",
  keywords: ["musical theatre", "audition", "vocal", "singer", "accompanist", "pianist", "music director", "online course"],
  openGraph: {
    type: "website",
    locale: "en_AU",
    alternateLocale: "en_US",
    url: APP_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "A video course for musical theatre performers. Prepare your music, set your tempo, and walk into your audition feeling calm and in control.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: "A video course for musical theatre performers. Prepare your music, set your tempo, and walk into your audition feeling calm and in control.",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#1e3260",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <NeonAuthUIProvider
          authClient={authClient as unknown as ComponentProps<typeof NeonAuthUIProvider>["authClient"]}
          defaultTheme="light"
          redirectTo="/welcome"
          baseURL={process.env.NEXT_PUBLIC_APP_URL || ""}
        >
          <Providers>
            <TooltipProvider>
              {children}
              <Sonner position="top-center" />
              <AnalyticsTracker />
              <Analytics />
            </TooltipProvider>
          </Providers>
        </NeonAuthUIProvider>
      </body>
    </html>
  );
}
