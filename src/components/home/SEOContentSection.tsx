import React from 'react';
import Link from 'next/link';
import { ChefHat, GlassWater, Sparkles, Users } from 'lucide-react';

const SEOContentSection = () => {
  return (
    <section className="bg-background py-4 relative overflow-hidden border-t border-border/10">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-left mb-12 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground uppercase tracking-tight leading-tight">
            Premium <span className="text-primary italic">Hospitality Services</span> <br className="hidden sm:block" /> For Your Home
          </h2>
          <p className="mt-6 text-muted-foreground text-sm sm:text-base font-medium leading-relaxed border-l-2 border-primary/20 pl-6">
            Tastico brings professional culinary and service experts to your doorstep, 
            making your home events effortless and memorable. Elevating the art of hosting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1: 1. Hire Private Chef for House Party */}
          <div className="glass-card p-6 rounded-2xl border border-border/10 hover-lift space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <ChefHat className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-foreground">
                Hire Private Chef for House Party
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Looking for a <span className="text-foreground font-semibold">private chef near me</span> to make your hosting duties stress-free? Our <span className="text-foreground font-semibold">home chef booking</span> platform connects you with verified culinary experts. Whether it&apos;s a family gathering or an intimate dinner, you can easily <span className="text-foreground font-semibold">hire chef for house party</span> requirements through Tastico.
            </p>
            <div className="pt-2">
              <Link href="/services" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1">
                Explore Chef Services &rarr;
              </Link>
            </div>
          </div>

          {/* Card 2: Bartender for Events and Weddings */}
          <div className="glass-card p-6 rounded-2xl border border-border/10 hover-lift space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <GlassWater className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-foreground">
                Bartender for Events and Weddings
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Elevate your drinks menu with a professional <span className="text-foreground font-semibold">bartender for party</span> celebrations or large-scale gatherings. From mixologists craft cocktail experiences at home to dedicated drink counters at cocktail evenings, find the perfect staff support for weddings and celebrations with guaranteed ease and safety.
            </p>
            <div className="pt-2">
              <Link href="/services" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1">
                Explore Bartender Services &rarr;
              </Link>
            </div>
          </div>

          {/* Card 3: Chef for Birthday Party at Home */}
          <div className="glass-card p-6 rounded-2xl border border-border/10 hover-lift space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-foreground">
                Chef for Birthday Party at Home
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Celebrate your milestone stress-free with a dedicated <span className="text-foreground font-semibold">chef for birthday party</span> at home. Prepare customized menus that catering exactly according to guest dietary preferences. With Tastico, you can easily <span className="text-foreground font-semibold">hire cook for home event</span> requirements that treat friends and family right.
            </p>
            <div className="pt-2">
              <Link href="/services" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1">
                View Menu Categories &rarr;
              </Link>
            </div>
          </div>

          {/* Card 4: Book Event Staff for Home Parties */}
          <div className="glass-card p-6 rounded-2xl border border-border/10 hover-lift space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-foreground">
                Book Event Staff for Home Parties
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Need servers or help organizing table set ups? Seamless <span className="text-foreground font-semibold">event staff booking</span> lets you focus strictly on entertaining your family. Avoid clutter post-party. Focus squarely on hospitality without doing standard chores. Book multi-tier staff across bartenders and servers all in one package online.
            </p>
            <div className="pt-2">
              <Link href="/services" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1">
                Meet Servicing Staff &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOContentSection;
