import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infinityalgopower.com"),
  title: "INFINITYALGO POWER | Advanced Trading Platform for Modern Investors",
  description: "Experience premium trading with real-time signals, advanced analytics, and professional-grade tools. Join 50,000+ successful traders on the most intuitive trading platform.",
  keywords: [
    "trading platform",
    "stock trading",
    "forex signals",
    "crypto trading",
    "investment tools",
    "trading signals",
    "market analysis",
    "algorithmic trading",
    "fintech",
    "financial technology",
    "منصة تداول",
    "تداول العملات",
    "إشارات تداول",
  ],
  authors: [{ name: "INFINITYALGO POWER Team" }],
  creator: "INFINITYALGO POWER",
  publisher: "INFINITYALGO POWER",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_EG",
    url: "https://infinityalgopower.com",
    siteName: "INFINITYALGO POWER",
    title: "INFINITYALGO POWER | Advanced Trading Platform",
    description: "Professional trading platform with real-time signals and advanced analytics",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "INFINITYALGO POWER - Advanced Trading Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INFINITYALGO POWER | Advanced Trading Platform",
    description: "Professional trading platform with real-time signals and advanced analytics",
    creator: "@infinityalgopower",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: "https://infinityalgopower.com",
    languages: {
      'en-US': 'https://infinityalgopower.com/en',
      'ar-EG': 'https://infinityalgopower.com/ar',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#10b981" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${cairo.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
