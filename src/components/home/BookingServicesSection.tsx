"use client";

import React from "react";
import { ChefHat, ArrowRight } from "lucide-react";
import { FaGlassMartini, FaUserTie } from "react-icons/fa";
import { GiCook, GiVacuumCleaner } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import {
  toggleServiceCategory,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { RootState } from "@/store";

type Service = {
  name: string;
  price: string;
  icon: React.ElementType;
  value: ServiceCategory;
};

const services: Service[] = [
  { name: "Chef", price: "₹3500+", icon: ChefHat, value: "CHEF" },
  { name: "Cook", price: "₹2000+", icon: GiCook, value: "COOK" },
  { name: "Bartender", price: "₹1800+", icon: FaGlassMartini, value: "BARTENDER" },
  { name: "Waiter", price: "₹1200+", icon: FaUserTie, value: "WAITER" },
  { name: "Cleaner", price: "₹1000+", icon: GiVacuumCleaner, value: "CLEANER" },
];

export default function BookingServicesSection() {
  const dispatch = useDispatch();
  const router = useRouter();

  const selectedServices = useSelector(
    (state: RootState) => state.booking.serviceCategory
  );

  return (
<<<<<<< HEAD
    <section className="section-spacing bg-background relative overflow-hidden">
      {/* Enhanced background with animated gradient mesh */}
      <div className="absolute inset-0 gradient-mesh opacity-70 animate-pulse" style={{animationDuration: '8s'}} />
      <div className="absolute top-0 -left-32 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-primary/10 rounded-full blur-[120px] sm:blur-[140px] md:blur-[160px] animate-float" />
      <div className="absolute bottom-0 -right-32 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-primary/8 rounded-full blur-[120px] sm:blur-[140px] md:blur-[160px] animate-float" style={{animationDelay: '1s'}} />
      
      {/* Additional subtle overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(128,0,32,0.03),transparent_70%)]" />
=======
    <section className="py-16 md:py-24 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 rounded-full blur-[140px] opacity-50" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-primary/15 rounded-full blur-[140px] opacity-50" />
>>>>>>> 3e2dc44a7f211a9c20c9d26fa9ad74df982b369f

      <div className="container-responsive relative z-10">

<<<<<<< HEAD
        {/* Enhanced Heading Section with decorative elements */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 lg:mb-20 animate-fade-in-up">
          <div className="relative inline-flex items-center gap-2 md:gap-3 mb-4 sm:mb-5 md:mb-6 text-primary">
            <div className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary to-primary"></div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] relative">
              Premium Services
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></span>
            </span>
            <div className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent via-primary to-primary"></div>
          </div>
          
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-foreground mb-4 sm:mb-5 md:mb-6 tracking-tighter px-4 relative">
            <span className="relative inline-block">
              BOOK THE 
              <span className="absolute -inset-2 bg-primary/5 blur-2xl rounded-full -z-10"></span>
            </span>
            {" "}
            <span className="text-primary italic relative inline-block">
              SERVICE
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 rounded-full"></span>
            </span>
=======
        {/* ================= HEADING ================= */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-foreground mb-6 tracking-tighter italic uppercase">
            BOOK THE <span className="text-primary not-italic">SERVICE</span>
>>>>>>> 3e2dc44a7f211a9c20c9d26fa9ad74df982b369f
          </h2>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl md:max-w-2xl mx-auto font-medium leading-relaxed px-4">
            From gourmet dinners to daily assistance—select the experts you need.
<<<<<<< HEAD
            <span className="block mt-2 font-bold text-foreground/80 text-primary">We handle the staff and the ingredients.</span>
          </p>
        </div>

        {/* Enhanced Mobile & Tablet Swiper - Premium styling */}
        <div className="lg:hidden">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1.2}
            centeredSlides={true}
            spaceBetween={16}
            loop
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.3,
                spaceBetween: 18,
              },
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.2,
                spaceBetween: 24,
              },
            }}
            className="!pb-4"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const active = selectedServices.includes(service.value);

              return (
                <SwiperSlide key={service.name}>
                  <div
                    onClick={() => {
                      dispatch(toggleServiceCategory(service.value));
                      router.push("/user/booking/create");
                    }}
                    className={`
                      relative cursor-pointer w-full card-interactive
                      rounded-2xl sm:rounded-3xl p-5 sm:p-6
                      border-2 transition-all duration-500
                      flex flex-col items-center
                      ${active ? 
                        "border-primary scale-105 shadow-2xl shadow-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" : 
                        "border-border glass-card hover:border-primary/30 shadow-xl"
                      }
                    `}
                  >
                    {/* Background animated gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl" />
                    
                    {/* Enhanced Icon */}
                    <div className={`
                      relative mb-4 sm:mb-5 p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-300
                      ${active ? 
                        "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl shadow-primary/40 animate-glow-pulse" : 
                        "bg-gradient-to-br from-muted/80 to-muted/60 text-primary shadow-lg"
                      }
                    `}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl sm:rounded-2xl" />
                      <Icon size={32} className="relative z-10 sm:w-9 sm:h-9" />
                    </div>
                    
                    {/* Service details */}
                    <h3 className="relative font-extrabold text-base sm:text-lg text-foreground mb-1 uppercase tracking-tight z-10">{service.name}</h3>
                    <p className="text-[9px] sm:text-[10px] text-muted-foreground uppercase font-bold tracking-widest opacity-75">Starts at</p>
                    <p className="text-lg sm:text-xl font-black bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent">{service.price}</p>
                    
                    {/* Active indicator */}
                    {active && (
                      <div className="absolute top-3 right-3 z-20">
                        <div className="relative flex h-3.5 w-3.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/50"></span>
                        </div>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Enhanced Desktop & Large Tablet Grid - Premium styling */}
        <div className="hidden lg:grid grid-cols-2 xl:grid-cols-5 gap-4 md:gap-5 lg:gap-6 xl:gap-8">
          {services.map((service, index) => {
=======
            <span className="block mt-2 font-bold text-foreground/80">
              We handle the staff and the ingredients.
            </span>
          </p>
        </div>

        {/* ================= RESPONSIVE GRID ================= */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-6">
          {services.map((service) => {
>>>>>>> 3e2dc44a7f211a9c20c9d26fa9ad74df982b369f
            const Icon = service.icon;
            const active = selectedServices.includes(service.value);

            return (
              <div
                key={service.name}
                onClick={() => {
                  dispatch(toggleServiceCategory(service.value));
                  router.push("/user/booking/create");
                }}
                style={{ '--index': index } as React.CSSProperties}
                className={`
<<<<<<< HEAD
                  relative group cursor-pointer animate-scale-in stagger-animation card-interactive
                  rounded-2xl lg:rounded-3xl p-5 lg:p-6 xl:p-8
                  border-2 transition-all duration-500 ease-out
                  flex flex-col items-center text-center
                  focus-ring overflow-hidden
                  ${active ? 
                    "border-primary ring-4 ring-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent shadow-primary-lg" : 
                    "border-border glass-card hover:glass-card-strong hover:border-primary/50 hover-lift hover-glow"
                  }
                `}
              >
                {/* Animated background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl lg:rounded-3xl" />
                
                {/* Enhanced Icon Container with multiple effects */}
                <div
                  className={`
                    relative mb-5 lg:mb-6 xl:mb-8 p-4 lg:p-5 xl:p-6 rounded-xl lg:rounded-2xl 
                    transition-all duration-500 group-hover:scale-110 group-hover:rotate-6
                    ${active ? 
                      "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl shadow-primary/40 animate-glow-pulse" : 
                      "bg-gradient-to-br from-muted/80 to-muted/60 text-primary group-hover:from-primary group-hover:to-primary/80 group-hover:text-primary-foreground group-hover:shadow-2xl group-hover:shadow-primary/40"
                    }
                  `}
                >
                  {/* Icon glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl lg:rounded-2xl" />
                  <Icon size={40} className="relative z-10 lg:w-11 lg:h-11 xl:w-12 xl:h-12" />
                </div>

                {/* Service Name with enhanced styling */}
                <h3 className="relative font-black text-lg lg:text-xl xl:text-2xl text-foreground mb-3 lg:mb-4 uppercase tracking-tight group-hover:text-primary transition-colors z-10">
                  {service.name}
                </h3>

                {/* Enhanced Pricing Section */}
                <div className="relative space-y-1 mb-4 lg:mb-5 xl:mb-6 z-10">
                  <p className="text-[10px] lg:text-xs font-black text-muted-foreground uppercase tracking-[0.2em] opacity-75">
                    Starting At
                  </p>
                  <p className="text-xl lg:text-2xl xl:text-3xl font-black bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent drop-shadow-sm">
                    {service.price}
                  </p>
                </div>

                {/* Enhanced Status Indicators with animation */}
                {active && (
                  <div className="absolute top-3 right-3 lg:top-4 lg:right-4 z-20">
                    <div className="relative flex h-4 w-4 lg:h-5 lg:w-5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 lg:h-5 lg:w-5 bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/50"></span>
                    </div>
                  </div>
                )}

                {/* Enhanced Hover Action with icon */}
                <div className="relative mt-3 lg:mt-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs lg:text-sm px-4 py-2 rounded-full glass-card-light group-hover:glass-card-strong">
                    <span>BOOK NOW</span>
                    <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 transition-transform group-hover:translate-x-1" />
=======
                  relative group cursor-pointer
                  rounded-xl p-2 md:p-5
                  bg-card/50 backdrop-blur-xl
                  border-2 transition-all duration-500 ease-out
                  flex flex-col items-center text-center
                  hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20
                  ${active
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"}
                `}
              >
                {/* ICON */}
                <div
                  className={`
                    mb-4 p-3 md:p-4 rounded-xl transition-all duration-300
                    ${active
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"}
                  `}
                >
                  <Icon size={24} className="md:w-8 md:h-8" />
                </div>

                {/* TITLE */}
                <h3 className="font-bold text-sm md:text-lg text-foreground uppercase tracking-tight">
                  {service.name}
                </h3>

                {/* PRICE */}
                <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  Starting At
                </p>
                <p className="text-sm md:text-xl font-black text-primary">
                  {service.price}
                </p>

                {/* ACTIVE DOT */}
                {active && (
                  <div className="absolute top-3 right-3 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </div>
                )}

                {/* HOVER BUTTON (Desktop Only) */}
                <div className="hidden md:flex mt-4 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-bold text-xs">
                    BOOK <ArrowRight className="w-3 h-3" />
>>>>>>> 3e2dc44a7f211a9c20c9d26fa9ad74df982b369f
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
