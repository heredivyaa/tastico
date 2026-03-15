
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Navigation } from "swiper/modules";
import { Star, ShoppingCart, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import { useMenus } from "@/hooks/menu";
import { Spinner } from "@/components/ui/spinner";

export default function DishSliderSection() {
    const { data, isLoading } = useMenus();
    const dishes = data?.menus ?? [];

    if (isLoading) {
        return (
            <section className="bg-background py-24 flex justify-center">
                <Spinner size={48} className="text-primary" />
            </section>
        );
    }

    if (!dishes.length) return null;

    return (
        <section className="bg-background py-24 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />

            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Chef's Specials</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tight">
                            Featured <span className="text-primary">Dishes</span>
                        </h2>
                        <p className="text-muted-foreground max-w-lg text-lg leading-relaxed">
                            Discover our most loved culinary creations, freshly prepared by elite chefs.
                        </p>
                    </div>
                    <Link href="/services/menus" className="group flex items-center gap-2 text-primary font-bold hover:underline mb-2">
                        View All Dishes <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Swiper Slider */}
                <Swiper
                    modules={[Autoplay, EffectCoverflow, Navigation]}
                    effect="coverflow"
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView="auto"
                    loop={dishes.length > 5}
                    coverflowEffect={{
                        rotate: 5,
                        stretch: 0,
                        depth: 100,
                        modifier: 2.5,
                        slideShadows: false,
                    }}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    navigation={{
                        nextEl: ".dish-next",
                        prevEl: ".dish-prev",
                    }}
                    breakpoints={{
                        320: { slidesPerView: 1.2, spaceBetween: 20 },
                        640: { slidesPerView: 2, spaceBetween: 30 },
                        1024: { slidesPerView: 3, spaceBetween: 40 },
                        1440: { slidesPerView: 4, spaceBetween: 50 },
                    }}
                    className="dish-swiper !py-12"
                >
                    {dishes.map((dish) => (
                        <SwiperSlide key={dish.id} className="w-[300px] sm:w-[350px]">
                            <DishCard dish={dish} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation */}
                <div className="flex justify-center gap-4 mt-8">
                    <button className="dish-prev p-3 rounded-full border border-border hover:bg-primary hover:text-white transition-all">
                        <ArrowRight className="w-5 h-5 rotate-180" />
                    </button>
                    <button className="dish-next p-3 rounded-full border border-border hover:bg-primary hover:text-white transition-all">
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}

function DishCard({ dish }: { dish: any }) {
    const imageUrl = dish.image?.url || "/demoMenu.png";

    return (
        <div className="group relative bg-card rounded-[2.5rem] border border-border overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30 h-full">
            {/* Image Wrapper */}
            <div className="relative h-36 sm:h-64 w-full overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Price Tag
                <div className="absolute bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-2xl font-black text-xl shadow-lg">
                    ₹{dish.price}
                </div> */}

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {dish.category?.name || "Premium"}
                </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded ${dish.isVeg ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {dish.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                    <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold text-foreground">4.7</span>
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                    {dish.name}
                </h3>

                {/* <p className="text-muted-foreground text-sm line-clamp-2 min-h-[2.5rem]">
                    {dish.description || "A masterfully crafted dish using only the finest ingredients for a gourmet experience."}
                </p> */}

                {/* Action */}
                <Link
                    href={`/user/booking/create`}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-muted hover:bg-primary  hover:text-primary-foreground rounded-2xl transition-all duration-300 group/btn"
                >
                    <span className="text-xs font-black uppercase tracking-[0.2em]">Add to Booking</span>
                    <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
                </Link>
            </div>
        </div>
    );
}
