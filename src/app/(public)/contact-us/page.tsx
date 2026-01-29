"use client";

import React from "react";
import { ShieldCheck, CheckCircle } from "lucide-react";
import { contactPageData as data } from "@/data/contact-us";

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">

      {/* HERO */}
      <section className=" text-primary py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {data.hero.title}
        </h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90">
          {data.hero.subtitle}
        </p>
      </section>

      {/* ABOUT */}
      <section className="card rounded-none  mx-auto px-4 py-16">
        <h2 className="text-3xl text-center font-bold mb-6 text-primary">
          {data.about.title}
        </h2>
        <div className="text-muted-foreground text-start leading-relaxed space-y-4">
          {data.about.paragraphs.map((p, i) => (
            <p key={i} className={i === 3 ? "font-semibold text-foreground" : ""}>
              {`${i+1+'.'+ p}`}
            </p>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className=" py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl text-center font-bold mb-8 text-primary">
            {data.howItWorks.title}
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {data.howItWorks.steps.map((step, i) => (
              <div key={i} className="bg-card p-6 rounded-xl border">
                <h3 className="font-bold text-primary mb-2">
                  Step {i + 1}
                </h3>
                <p className="text-muted-foreground">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="card rounded-none  mx-auto px-4 py-16">
        <h2 className="text-3xl text-center font-bold mb-8 text-primary">
          {data.services.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.services.items.map(service => (
            <div key={service.title} className="bg-card p-6 rounded-xl border">
              <h3 className="font-bold text-lg mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className=" py-16">
        <div className=" mx-auto px-4">
          <h2 className="text-3xl text-center font-bold mb-6 text-primary">
            {data.events.title}
          </h2>

          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.events.items.map(event => (
              <li key={event} className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={18} />
                <span className="text-muted-foreground">{event}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="card rounded-none  mx-auto px-4 py-16">
        <h2 className="text-3xl text-center font-bold mb-8 text-primary">
          {data.whyChoose.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {data.whyChoose.items.map(item => (
            <div key={item} className="bg-card p-5 rounded-xl border flex items-center gap-3">
              <ShieldCheck className="text-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HYGIENE */}
      <section className=" flex py-16 border-t">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-primary">
            {data.hygiene.title}
          </h2>

          <ul className="space-y-2 text-muted-foreground">
            {data.hygiene.points.map(p => (
              <li key={p}>✔ {p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* CANCELLATION */}
      <section className="card rounded-none flex flex-col items-center justify-center mx-auto  px-4 py-16">
        <h2 className="text-3xl font-bold mb-6 text-primary">
          {data.cancellation.title}
        </h2>

        <div className="text-muted-foreground space-y-2">
          {data.cancellation.points.map(p => (
            <p key={p}>✔ {p}</p>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-primary py-12 text-center">
        <p className="font-semibold mb-2">{data.footer.email}</p>
        <p>{data.footer.phones}</p>
      </footer>
    </div>
  );
}
