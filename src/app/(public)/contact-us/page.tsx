'use client';

import React from 'react';
import {
  ShieldCheck,
  CheckCircle
} from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">

      {/* HERO */}
      <section className="bg-primary text-primary-foreground py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          TASTICO — Taste At Service
        </h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90">
          Trusted In Comfortable Occasions. Bringing professional chefs & hospitality experts to your home.
        </p>
      </section>

      {/* ABOUT US */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-6 text-primary">About Us</h2>
        <div className="text-muted-foreground leading-relaxed space-y-4">
          <p>
            <strong className="text-foreground">TASTICO</strong> is India’s trusted home-service platform that
            brings professional chefs and hospitality experts directly to your doorstep.
            All partners are verified and trained in hygiene & safety standards.
          </p>
          <p>
            We offer experienced Chefs, Cooks, Bartenders, Waiters, Cleaners, Ingredients Delivery
            and Designer Cakes — for any occasion.
          </p>
          <p>
            Whether it’s a family dinner, birthday celebration, anniversary, house party, festival
            cooking or corporate event — we ensure restaurant-style taste and world-class service
            in the comfort of your home.
          </p>
          <p className="font-semibold text-foreground">
            At TASTICO, we believe great food creates great memories — and home is the best place to experience both.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-primary">How It Works</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              'Choose a Service',
              'Select Date, Time & Location',
              'Pick Menu or Share Requirements',
              'Relax & Enjoy'
            ].map((step, i) => (
              <div
                key={i}
                className="bg-card text-card-foreground p-6 rounded-xl border border-border"
              >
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
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-primary">Our Services</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            ['Chef for Home', 'Restaurant-style meals cooked fresh at home'],
            ['Cook for Daily Meals', 'Breakfast, lunch, dinner or full-day cooking'],
            ['Waiters / Service Staff', 'Professional hospitality for events'],
            ['Bartenders', 'Cocktail & mocktail specialists'],
            ['Cleaners', 'Post-party cleaning & assistance'],
            ['Ingredients Delivery', 'Fresh ingredients delivered'],
            ['Designer Cake ⭐', 'Custom premium cakes for all celebrations']
          ].map(([title, desc]) => (
            <div
              key={title}
              className="bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-primary">
            Events We Specialize In
          </h2>

          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Birthday Parties',
              'House Parties',
              'Anniversary Celebrations',
              'Family & Friends Dinner',
              'Corporate Events',
              'Festival Cooking',
              'Bachelor / Housewarming',
              'Pooja / Ceremony Catering'
            ].map(event => (
              <li key={event} className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={18} />
                <span className="text-muted-foreground">{event}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-primary">
          Why Choose TASTICO
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            'Verified & Experienced Partners',
            'Hygiene & Safety Priority',
            'On-Time Arrival',
            'Flexible Booking Duration',
            'Transparent Pricing',
            'Complete Hospitality Experience'
          ].map(feature => (
            <div
              key={feature}
              className="bg-card border border-border p-5 rounded-xl flex items-center gap-3"
            >
              <ShieldCheck className="text-primary" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HYGIENE */}
      <section className="bg-card py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-primary">
            Hygiene & Safety Policy
          </h2>

          <ul className="space-y-2 text-muted-foreground">
            <li>✔ Clean uniform & utensils</li>
            <li>✔ Safe food handling</li>
            <li>✔ Workstation cleaned after cooking</li>
            <li>✔ Alcohol served only by trained bartenders</li>
            <li>✔ Zero tolerance for misconduct</li>
          </ul>
        </div>
      </section>

      {/* CANCELLATION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-6 text-primary">
          Cancellation & Refund Policy
        </h2>

        <div className="text-muted-foreground space-y-2">
          <p>✔ Cancel before 24 hours → 50% refund</p>
          <p>✔ Cancel within 24 hours → No refund</p>
          <p>
            ✔ Put booking on hold for ₹199 (valid for 3 months)
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground py-12 text-center">
        <p className="font-semibold mb-2">
          support@tastico.in | hello.tastico@gmail.com
        </p>
        <p>
          Customer: +91-XXXXXXXXXX | Experts: +91-XXXXXXXXXX
        </p>
      </footer>

    </div>
  );
}
    