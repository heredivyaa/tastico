import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import React from 'react'

export const metadata: Metadata = {
  title: {
    absolute: "Hire Private Chef & Bartender for House Parties & Events | Tastico"
  },
  description: "Book professional private chefs, bartenders, and event staff for house parties, birthdays, weddings, and home dining. Call 91-6209628084 for help and bookings.",
  openGraph: {
    title: "Hire Private Chef & Bartender for House Parties & Events | Tastico",
    description: "Book professional private chefs, bartenders, and event staff for house parties, birthdays, weddings, and home dining.",
    url: "https://www.tastico.co.in",
    siteName: "Tastico",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tastico - Hire Private Chefs & Bartenders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Private Chef & Bartender for House Parties & Events | Tastico",
    description: "Book professional private chefs, bartenders, and event staff with Tastico.",
    images: ["/og-image.png"],
  },
};

const page = () => {
  return (
    <div>
      <HomePage />
      
      {/* Structured Data (Schema Markup) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Tastico",
            "url": "https://www.tastico.co.in",
            "description": "Hire private chefs, bartenders and event staff for house parties and events.",
            "telephone": "+91-6209628084",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "India"
            }
          })
        }}
      />
    </div>
  )
}

export default page;

