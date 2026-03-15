"use client";

import React from "react";
import { CheckCircle, AlertOctagon } from "lucide-react";

const cancellationPageData = {
  hero: {
    title: "Cancellation & Refund Policy",
    subtitle: "Please review our refund guidelines prior to making slot bookings for accurate service assignments.",
  },
  sections: [
    {
      title: "1. Standard Cancellations Timeline",
      points: [
        "Cancel before 24 hours of start time → **50% refund**",
        "Cancel within 24 hours of start time → **No refund** (Zero settlement for assigned professionals block fees)",
        "Bookings on hold fees **₹199** valid for standard 3 months duration lock accurately.",
      ]
    },
    {
      title: "2. Safe Support Disputes process",
      points: [
        "Refund processing triggers only via formal dashboard cancellation clicks securely aligned.",
        "Operational delays resulting professionals absence distributes full coverage refunds automatically.",
        "Support settlement processed back via Razorpay instruments aggregates duration 5-7 bank days standard timing.",
      ]
    }
  ]
};

export default function CancellationPolicyPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* HERO */}
      <section className="text-opacity text-primary py-20 text-center px-4 relative overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
          {cancellationPageData.hero.title}
        </h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90 text-muted-foreground">
          {cancellationPageData.hero.subtitle}
        </p>
      </section>

      {/* CONTENT SECTIONS */}
      {cancellationPageData.sections.map((section, index) => (
        <section 
          key={index} 
          className={`px-4 py-16 ${index % 2 === 0 ? "bg-card/30" : "bg-transparent"}`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary flex items-center gap-3">
              <AlertOctagon className="w-6 h-6 text-primary" />
              {section.title}
            </h2>
            <ul className="space-y-4 text-muted-foreground">
              {section.points.map((point, k) => (
                <li key={k} className="flex gap-3 text-start leading-relaxed items-start">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* FOOTER AESTHETIC BUFFER */}
      <footer className="py-12 text-center text-xs text-muted-foreground border-t">
        <p>© {new Date().getFullYear()} Tastico Cancellation Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
