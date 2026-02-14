
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { useCities } from "@/hooks/useCities";
import { Spinner } from "../ui/spinner";
import Link from "next/link";


import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { MapPin, MapPinCheck } from "lucide-react";

import { setBookingField } from "@/store/booking/booking.slice";

const CityCard = ({ city }: { city: any }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSelectCity = () => {
    dispatch(
      setBookingField({
        key: "cityId",
        value: city.id,
      })
    );

    router.push("/user/booking/create");
  };

  return (
    <button
      onClick={handleSelectCity}
      className="group block w-48 sm:w-52 md:w-56 shrink-0 text-left card-interactive"
    >
      <div
        className="
          relative overflow-hidden
          rounded-lg
          bg-card text-card-foreground
          border-2 border-border
          transition-all duration-500
          group-hover:-translate-y-3
          group-hover:shadow-2xl
          group-hover:shadow-primary/30
          group-hover:border-primary
        "
      >
        {/* Enhanced IMAGE with overlay effects */}
        <div className="relative h-40 sm:h-44 md:h-48 w-full overflow-hidden">
          <div
            className="
              absolute inset-0 bg-cover bg-center
              grayscale group-hover:grayscale-0
              scale-110 group-hover:scale-100
              transition-all duration-700
            "
            style={{
              backgroundImage: `url(${city.image?.url || "/city.jpg"})`,
            }}
          />
          
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Glow effect */}
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen" />
        </div>

        {/* Enhanced NAME PLATE with glassmorphism */}
        <div
          className="
            relative flex items-center justify-center gap-2
            p-4
            glass-card
            border-t-2 border-border
            transition-all duration-500
            group-hover:bg-primary
            group-hover:text-primary-foreground
            group-hover:border-primary
          "
        >
          <MapPin className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
          <p className="text-sm font-bold uppercase tracking-tight">
            {city.name}
          </p>
          
          {/* Shine effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
      </div>
    </button>
  );
};



export default function CitiesSection() {
  const { data, isLoading, error } = useCities();
  const cities = data?.cities ?? [];

  if (isLoading) {
    return (
      <div className="h-96 bg-background flex items-center justify-center">
        <Spinner size={40} className="text-primary" />
      </div>
    );
  }

  if (error || !cities.length) return null;

  return (
    <section className="bg-background py-24 relative overflow-hidden animate-on-scroll">
      {/* Enhanced ACCENT GLOW with animation */}
      <div
        className="
          absolute inset-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[800px] h-[300px]
          bg-primary/20
          blur-[120px]
          rounded-full
          pointer-events-none
          animate-pulse
        "
      />
      
      {/* Additional floating gradients */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 blur-[100px] rounded-full animate-float" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-16">

        {/* Enhanced HEADER with gradient accents */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 glass-card-light border border-primary/20 px-3 py-1.5 rounded-full backdrop-blur-md hover-glow mb-2">
              <MapPinCheck className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/70">
                Available Locations
              </span>
            </div>
            <h2 className="text-foreground text-5xl md:text-6xl font-extrabold leading-none tracking-wide uppercase">
              <span className="relative inline-block">
                <span className="gradient-text-shine">NOW LIVE</span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent blur-sm" />
              </span>
              <br />
              <span className="gradient-text-shine">IN YOUR CITY</span>
            </h2>

            <p className="text-muted-foreground max-w-lg text-lg leading-relaxed">
              Bringing India’s most talented culinary and domestic professionals
              directly to your doorstep.
            </p>
          </div>

          <div className="hidden md:block text-right glass-card p-6 rounded-2xl border border-primary/20 hover-lift">
            <p className="text-primary font-black text-4xl leading-none bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent">
              {cities.length}
            </p>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mt-2">
              Active Locations
            </p>
          </div>
        </div>

        {/* SLIDER */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={6} // Much smaller gap for mobile
          slidesPerView={1.8} // Show more cards on mobile
          loop={cities.length > 4}
          speed={5000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            420: { slidesPerView: 2.1, spaceBetween: 8 },
            480: { slidesPerView: 2.3, spaceBetween: 10 },
            640: { slidesPerView: 2.5, spaceBetween: 14 },
            768: { slidesPerView: 3.5, spaceBetween: 18 },
            1024: { slidesPerView: 5.5, spaceBetween: 24 },
          }}
          className="pb-8"
        >
          {cities.map((city: any) => (
            <SwiperSlide key={city.id}>
              <CityCard city={city} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

