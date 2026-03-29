"use client";

import React from "react";
import { CheckCircle, AlertOctagon } from "lucide-react";

const cancellationPageData = {
  hero: {
    title: "TASTICO — Cancellation & Refund Policy",
    subtitle: "At TASTICO, we understand that plans can change. Our cancellation and refund policy is designed to be fair to both customers and service professionals (CHEFS, COOKS, BARTENDERS, SINGER, WAITER AND CLEANERS).",
  },
  sections: [
    {
      title: "CANCELLATTION PLOICY (TASTICO)",
      points: [
        "**NON Refundable policy**",
        "If you cancel within **24 hours**, no refund will be applicable.",
        "If you cancel before **24 hours** of the service time, **50%** of the advance booking amount will be refunded.",
      ]
    },
    {
      title: "CHANGE BOOKING DATE",
      points: [
        "However, if the cancellation is within 24 hours, you can change the booking date by paying **₹199**, instead of cancelling.",
        "Before the booking time of **24hours**, you can change the booking date in free.",
        "Once booking date change, you get a validity of up to **1 month**, and you can take the service by choosing the date within the month.",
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
