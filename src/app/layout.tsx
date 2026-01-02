import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Script from "next/script";
import ReduxProvider from "@/store/ReduxProvider";
import QueryProvider from "@/lib/QueryProvider";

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
  ],
  applicationName: "Tastico",
  metadataBase: new URL("https://www.tastico.in"),
  alternates: { canonical: "/" },
  icons: {
    icon: "/tasticoCap.svg",
    shortcut: "/tasticoCap.svg",
    apple: "/tasticoCap.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.tastico.in",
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
    description:
      "Book chefs and event staff at home with Tastico.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "Food & Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReduxProvider>
          <QueryProvider>
            <Navbar />

            <main className="bg-primary">
              {children}
              {/* Toast container */}
            </main>

            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              pauseOnHover
            />

            <Footer />
          </QueryProvider>
        </ReduxProvider>

        {/* ✅ Razorpay Script – Loaded ONCE globally */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
