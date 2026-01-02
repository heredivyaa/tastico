"use client";

import Image from "next/image";

interface StaffCardProps {
  staff: any;
}

export function StaffCard({ staff }: StaffCardProps) {
  const user = staff.user;
  const imageUrl =
    user?.userImage?.url || '/avatar.png';

  const city = staff.addresses?.[0]?.city?.name;
  const state = staff.addresses?.[0]?.city?.state;

  return (
    <div
      className="
        bg-card
        rounded-2xl
        border border-white/20
        shadow-md
        overflow-hidden
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-2xl
      "
    >
      {/* IMAGE */}
      <div className="relative h-56 w-full">
        <Image
          src={imageUrl}
          alt={user?.name || "Staff"}
          fill
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw,25vw"
          className="object-cover"
        />

        {/* EXPERIENCE BADGE */}
        <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
          {staff.yearsOfExperience}+ yrs
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-2 space-y-1">
        {/* NAME */}
        <h4 className="text-lg font-bold text-card-foreground">
          {user?.name}
        </h4>

        {/* EXPERTISE */}
        <p className="text-sm text-muted-foreground capitalize">
          {staff.expertise}
        </p>

        {/* SERVICE TAGS */}
        <div className="flex flex-wrap gap-2 pt-2">
          {staff.serviceCategories?.map((cat: string) => (
            <span
              key={cat}
              className="
                text-xs
                bg-primary/10
                text-primary
                px-3
                py-1
                rounded-full
                font-medium
              "
            >
              {cat}
            </span>
          ))}
        </div>

        {/* LOCATION + RATING */}
        <div className="flex items-center justify-between pt-3 text-sm">
          <span className="text-muted-foreground">
            {city ? `${city}, ${state}` : "Location not added"}
          </span>

          <span className="flex items-center gap-1 text-yellow-500">
            ⭐ {staff.ratingSummary?.average ?? "New"}
          </span>
        </div>
      </div>
    </div>
  );
}
