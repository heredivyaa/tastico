"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Award, ArrowRight } from "lucide-react";

const ROLE_IMAGE_MAP: Record<string, string> = {
  CHEF: "/partners/temp/chefs.png",
  COOK: "/partners/temp/chefs.png",
  BARTENDER: "/partners/temp/bartender.png",
  WAITER: "/partners/temp/waiter.png",
  CLEANER: "/partners/temp/cleaner.png",
  SINGER: "/partners/temp/singer.png",
};

function getRoleImage(categories: string[]): string {
  if (!categories?.length) return "/partners/temp/chefs.png";
  for (const cat of categories) {
    const img = ROLE_IMAGE_MAP[cat?.toUpperCase()];
    if (img) return img;
  }
  return "/partners/temp/chefs.png";
}

export function StaffCard({ staff }: { staff: any }) {
  const user = staff.user;
  const imageUrl = getRoleImage(staff.serviceCategories);

  return (
    <div
      className="
        group bg-card rounded-2xl border border-border
        overflow-hidden transition-all duration-500
        hover:-translate-y-2 hover:shadow-xl hover:border-primary/40
      "
    >
      {/* IMAGE */}
      <div className="relative h-64 w-auto overflow-hidden">
        <Image
          src={imageUrl}
          alt={user?.name || "Staff"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* EXPERIENCE BADGE */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-md shadow">
          <Award className="w-3 h-3" />
          {staff.yearsOfExperience || 0}+ yrs
        </div>
      </div>

      {/* CONTENT (ALWAYS VISIBLE) */}
      <div className="p-4 space-y-3">
        {/* NAME + RATING */}
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-bold text-foreground truncate">
            {user?.name}
          </h4>

          <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold">
              {staff.ratingSummary?.average
                ? Number(staff.ratingSummary.average).toFixed(1)
                : "New"}
            </span>
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap gap-2">
          {staff.serviceCategories?.slice(0, 3).map((cat: string) => (
            <span
              key={cat}
              className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-1 rounded-full"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={`/services/partners/${staff.id}`}
          className="
            flex items-center justify-between
            mt-3 px-4 py-2 rounded-lg
            bg-primary text-primary-foreground
            text-sm font-semibold
            transition-all duration-300 hover:brightness-110
          "
        >
          View Profile
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}