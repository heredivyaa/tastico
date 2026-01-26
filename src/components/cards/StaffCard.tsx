"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Award, ArrowRight } from "lucide-react";

export function StaffCard({ staff }: { staff: any }) {
  const user = staff.user;
  const imageUrl = user?.userImage?.url || "/avatar.png";

  return (
    <div
      className="
        group relative bg-card
        rounded-[2.5rem]
        border border-border
        overflow-hidden
        transition-all duration-500
        hover:-translate-y-2
        hover:border-primary/40
      "
    >
      {/* IMAGE */}
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={user?.name || "Staff"}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* EXPERIENCE */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-primary text-primary-foreground text-[10px] font-black px-3 py-1.5 rounded-xl shadow-lg uppercase tracking-widest">
          <Award className="w-3 h-3" />
          {staff.yearsOfExperience || 0}+ YRS
        </div>
      </div>

      {/* HOVER CONTENT */}
      <div
        className="
          absolute inset-x-0 bottom-0 z-20
          translate-y-full opacity-0
          group-hover:translate-y-0 group-hover:opacity-100
          transition-all duration-500
          bg-gradient-to-t from-background/95 via-background/70 to-transparent
          p-6 space-y-5
        "
      >
        {/* NAME */}
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-xl font-black text-foreground tracking-tight truncate">
            {user?.name}
          </h4>

          <div className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-lg">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-xs font-bold text-foreground">
              {staff.ratingSummary?.average
                ? Number(staff.ratingSummary.average).toFixed(1)
                : "New"}
            </span>
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap gap-2">
          {staff.serviceCategories?.slice(0, 2).map((cat: string) => (
            <span
              key={cat}
              className="text-[9px] font-black bg-primary/15 text-primary px-3 py-1 rounded-full uppercase tracking-widest"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={`/services/partners/${staff.id}`}
          className="
            group/cta flex items-center justify-between
            w-full px-5 py-4 rounded-2xl
            bg-primary text-primary-foreground
            transition-all duration-300 hover:brightness-110
          "
        >
          <span className="text-xs font-black uppercase tracking-widest">
            View Profile
          </span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
