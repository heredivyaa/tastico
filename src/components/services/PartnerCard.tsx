"use client";

import Link from "next/link";
import Image from "next/image";

interface PartnerCardProps {
  partner: any;
}

export default function PartnerCard({ partner }: PartnerCardProps) {
  const city = partner.addresses?.[0]?.city?.name;
  const categories: string[] = partner.serviceCategories ?? [];

  return (
    <Link
      href={`/services/partners/${partner.id}`}
      className="
        group bg-card text-card-foreground
        rounded-2xl p-5
        border border-white/20
        shadow-md
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
      "
    >
      {/* ================= IMAGE ================= */}
      <div className="relative flex justify-center">
        <Image
          src={partner.user?.userImage?.url || "/placeholder.png"}
          alt={partner.user?.name || "Staff"}
          width={96}
          height={96}
          unoptimized
          className="rounded-full object-cover border-4 border-primary shadow"
        />

        {/* CITY BADGE */}
        {city && (
          <span
            className="
              absolute -bottom-2
              bg-primary text-primary-foreground
              text-[10px] px-2 py-0.5
              rounded-full shadow
            "
          >
            {city}
          </span>
        )}
      </div>

      {/* ================= INFO ================= */}
      <div className="mt-4 text-center space-y-1">
        <h3 className="font-semibold text-base truncate">
          {partner.user?.name || "Unnamed Partner"}
        </h3>

        <p className="text-xs text-muted-foreground truncate">
          {partner.expertise || "Professional Staff"}
        </p>
      </div>

      {/* ================= EXPERIENCE + RATING ================= */}
      <div className="mt-4 flex items-center justify-between text-xs">
        <span
          className="
            bg-green-100 text-green-700
            px-2 py-1 rounded-full font-medium
          "
        >
          {partner.yearsOfExperience || 0}+ yrs
        </span>

        <span className="text-muted-foreground">
          ⭐ {partner.ratingSummary?.average ?? "New"}
        </span>
      </div>

      {/* ================= SERVICE CATEGORIES ================= */}
      {categories.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-1">
          {categories.slice(0, 3).map((cat, index) => (
            <span
              key={index}
              className="
                bg-muted text-muted-foreground
                text-[10px]
                px-2 py-0.5 rounded-full
              "
            >
              {cat}
            </span>
          ))}

          {categories.length > 3 && (
            <span className="text-[10px] text-muted-foreground">
              +{categories.length - 3} more
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
