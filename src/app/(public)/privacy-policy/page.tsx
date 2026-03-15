"use client";

import React from "react";
import { CheckCircle, ShieldCheck } from "lucide-react";

const privacyData = {
  hero: {
    title: "Privacy Policy",
    subtitle: "At TASTICO, we are committed to protecting your personal information. This policy explains how we collect and manage your data.",
  },
  sections: [
    {
      title: "1. Information We Collect",
      points: [
        "**Personal Data**: Name, email, active phone number, and delivery address to assign professionals.",
        "**Location Data**: Exact accurate geolocations used ONLY for coordinating staff support accurately.",
        "**Payment Data**: Secure payment transactions (e.g., Credit cards, UPID processed transparently) securely processed via gateways like Razorpay.",
      ]
    },
    {
      title: "2. Purpose of Collection",
      points: [
        "To process bookings and lock time buffers assigning your designated Chef, Cook, or Waiter accurately.",
        "To process safety settlements, communicate support updates, and securely finalize hourly aggregate invoices.",
        "To analyze platform interaction metrics maintaining optimal aggregate infrastructure speeds safely.",
      ]
    },
    {
      title: "3. Safe Data Disclosures",
      points: [
        "We share location markers ONLY with the assigned professional locking the hour blocks slot reserved for you.",
        "Data is strictly stored in secure servers preserving optimal aggregate standards safeguards.",
        "No data is shared to third-party resellers or vendors without prior consent aggregates.",
      ]
    },
    {
      title: "4. User Controls & Account Rights",
      points: [
        "You may update or cancel active account fields aligning support tickets desks securely processed correctly.",
        "Request data wiping instructions directly with support desk handles manually managed.",
        "Strict background aggregates monitor securely safely safely safely transparent correctly aligned.",
      ]
    }
  ]
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* HERO */}
      <section className="text-primary py-20 text-center px-4 relative overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
          {privacyData.hero.title}
        </h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90 text-muted-foreground">
          {privacyData.hero.subtitle}
        </p>
      </section>

      {/* CONTENT SECTIONS */}
      {privacyData.sections.map((section, index) => (
        <section 
          key={index} 
          className={`px-4 py-16 ${index % 2 === 0 ? "bg-card/30" : "bg-transparent"}`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-primary" />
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
        <p>© {new Date().getFullYear()} Tastico Privacy Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
