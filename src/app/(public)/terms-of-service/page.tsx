"use client";

import React from "react";
import { CheckCircle, ShieldAlert } from "lucide-react";

const termsData = {
  hero: {
    title: "Terms of Service",
    subtitle: "Welcome to TASTICO. Please read these terms carefully before using our platform services.",
  },
  sections: [
    {
      title: "1. Scope of Services",
      points: [
        "TASTICO acts as intermediate aggregator connecting clients with verified hospitality professionals.",
        "Clients book Chefs, Cooks, Bartenders, and Waiters for designated hour slots at locations provided.",
        "Menu ingredients delivery and custom requests can be requested separately where applicable.",
      ]
    },
    {
      title: "2. User Booking Responsibility",
      points: [
        "You must provide accurate addresses, timings, and custom food allergic warnings to the assigning professional.",
        "Slot locking completes via full or partial advanced settlements setup processing gateways.",
        "Professionals carry high-tier cooking safety verified backgrounds verified manually through Aggregation desks.",
      ]
    },
    {
      title: "3. Fees & Settlements Processing",
      points: [
        "Invoices align aggregates based on hour rates, quantity setup metrics, and specialized skills aggregates.",
        "All Settlements distribute seamlessly via integrated secure channels (e.g., Razorpay) directly aligned.",
      ]
    },
    {
      title: "4. Hygiene & Conduct Guidelines",
      points: [
        "Hygiene workstations mapped safety protocols strictly adhere post-cooking workspace cleanup instructions.",
        "Alcohol setups operate ONLY via legally authorized trained professionals verified setup aggregates slots.",
        "Misconduct towards assigning professionals triggers immediate termination blocks setup.",
      ]
    }
  ]
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* HERO */}
      <section className="text-primary py-20 text-center px-4 relative overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
          {termsData.hero.title}
        </h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90 text-muted-foreground">
          {termsData.hero.subtitle}
        </p>
      </section>

      {/* CONTENT SECTIONS */}
      {termsData.sections.map((section, index) => (
        <section 
          key={index} 
          className={`px-4 py-16 ${index % 2 === 0 ? "bg-card/30" : "bg-transparent"}`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-primary" />
              {section.title}
            </h2>
            <ul className="space-y-4 text-muted-foreground">
              {section.points.map((point, k) => (
                <li key={k} className="flex gap-3 text-start leading-relaxed items-start">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* FOOTER AESTHETIC BUFFER */}
      <footer className="py-12 text-center text-xs text-muted-foreground border-t">
        <p>© {new Date().getFullYear()} Tastico Legal Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
