import type { Metadata, Viewport } from "next";
import "./globals.css";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Script from "next/script";
import ReduxProvider from "@/store/ReduxProvider";
import QueryProvider from "@/lib/QueryProvider";
import ToastProvider from "@/components/providers/ToastProvider";
import FloatingCTA from "@/components/shared/FloatingCTA";
import { Suspense } from "react";
import GoogleAnalytics from "@/components/shared/GoogleAnalytics";

export const metadata: Metadata = {

  title: {
    default: "Tastico | Taste At Service",
    template: "%s | Tastico",
  },
  description:
    "Tastico helps you book trusted chefs, cooks, bartenders, waiters, and event staff for home parties and special occasions across India.",
  keywords: [
    "Tastico",
    "hire chef at home",
    "home chef booking",
    "party catering services",
    "event staff booking",
    "bartender for party",
    "waiter service",
    "private chef India",
    "home catering platform",
    "book chef online",
    "home party service",
  ],
  applicationName: "Tastico",
  metadataBase: new URL("https://www.tastico.co.in"),
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/en-IN",
    },
  },
  icons: {
    icon: "/tasticoCap.svg?v=1",
    shortcut: "/tasticoCap.svg?v=1",
    apple: "/tasticoCap.svg?v=1",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.tastico.co.in",
    siteName: "Tastico",
    title: "Tastico | Taste At Service",
    description:
      "Hire professional chefs and service staff for events and home parties.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tastico - Taste At Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tastico | Taste At Service",
    description: "Book chefs and event staff at home with Tastico.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "Food & Services",
};


import { getUserFromToken } from "@/lib/getUserFromToken";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromToken();
  const role = user?.role;

  return (
    <html lang="en">
      <body suppressHydrationWarning className="antialiased">
        <ReduxProvider>
          <QueryProvider>
            <Navbar />
            <main className="bg-background">{children}</main>
            <ToastProvider />
            <FloatingCTA role={role} />
            <Footer />
          </QueryProvider>
        </ReduxProvider>

        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />

        {/* Google Analytics with client navigation tracking */}
        <Suspense fallback={null}>
          <GoogleAnalytics GA_MEASUREMENT_ID="G-SQC4E6C58F" />
        </Suspense>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SQC4E6C58F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SQC4E6C58F');
          `}
        </Script>


      </body>
    </html>
  );
}
