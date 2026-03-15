import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import React from 'react'

export const metadata: Metadata = {
  title: "Tastico | Delicious Food & Online Ordering",
  description: "Tastico offers delicious food with quick delivery and a great dining experience. Order fresh meals online from Tastico.",
  openGraph: {
    title: "Tastico | Delicious Food & Online Ordering",
    description: "Tastico offers delicious food with quick delivery and a great dining experience. Order fresh meals online from Tastico.",
    url: "https://www.tastico.co.in",
    siteName: "Tastico",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tastico - Delicious Food & Online Ordering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tastico | Delicious Food & Online Ordering",
    description: "Tastico offers delicious food with quick delivery and a great dining experience. Order fresh meals online from Tastico.",
    images: ["/og-image.png"],
  },
};

const page = () => {
  return (
    <div>
      <HomePage />
    </div>
  )
}

export default page;

