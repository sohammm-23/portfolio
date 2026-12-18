import type { Metadata, Viewport } from "next";
import { Caveat, Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Soham Rawat — Software Engineer",
    template: "%s — Soham Rawat",
  },
  description: site.description,
  applicationName: "Soham Rawat",
  authors: [{ name: "Soham Rawat", url: site.github }],
  creator: "Soham Rawat",
  keywords: [
    "Soham Rawat",
    "software engineer",
    "Chennai",
    "VIT Chennai",
    "backend engineer",
    "AI engineer",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Soham Rawat",
    title: "Soham Rawat — Software Engineer",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Soham Rawat — Software Engineer",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d9d2c8" },
    { media: "(prefers-color-scheme: dark)", color: "#100d0b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${caveat.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--bg)]"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main
            id="main"
            className="mx-auto w-full max-w-[960px] flex-1 px-[22px] md:px-8"
          >
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
