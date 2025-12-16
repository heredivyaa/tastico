import React from 'react';

// ICON IMPORTS
import { GiCook, GiMeal, GiSausage, GiTacos, GiCakeSlice, GiCoffeeCup, GiWineBottle, GiVacuumCleaner } from "react-icons/gi";
import { FaCalendarAlt, FaStar, FaUtensils, FaShoppingCart, FaUserTie, FaMapMarkedAlt, FaGlassMartini } from "react-icons/fa";
import { MdOutlineLocalDining, MdOutlineRestaurantMenu } from "react-icons/md";
import { LuChefHat } from "react-icons/lu";

// Defined Maroon Color for consistency
export const PRIMARY_COLOR = "#800020";

// ---------------- TYPES ----------------
export interface Staff {
  name: string;
  role: string;
  rating: number;
  reviews: string;
  image: string;
}

export interface Cuisine {
  name: string;
  icon: any;
  image: string;
}

export interface City {
  name: string;
  image: string;
}

export interface Testimonial {
  name: string;
  feedback: string;
  photo: string;
}

import img from '/images/chefs.png'

// ---------------- DUMMY DATA ----------------
export const cuisines: Cuisine[] = [
  { name: "INDIAN", icon: GiMeal, image: "/images/indianCuisines.jpg" },
  { name: "ITALIAN", icon: GiSausage, image: "/images/italianCuisines.jpg" },
  { name: "CONTINENTAL", icon: GiCook, image: "/images/continentalCuisines.jpg" },
  { name: "MEXICAN", icon: GiTacos, image: "/images/italianCuisines.jpg" },
  { name: "DESSERTS", icon: GiCakeSlice, image: "/images/continentalCuisines.jpg" },
];

export const staffData: Staff[] = [
  { name: "Chef Anya Sharma", role: "Chef", rating: 4.9, reviews: "250+", image: "/images/demostaff/Chef.png" },
  { name: "Chef Anya Sharma", role: "Chef", rating: 4.9, reviews: "250+", image: "/images/demostaff/Chef.png" },
  { name: "Cook Rohan Patel", role: "Cook", rating: 4.0, reviews: "180+", image: "/images/demostaff/Cook.png" },
  { name: "Cook Rohan Patel", role: "Cook", rating: 4.0, reviews: "180+", image: "/images/demostaff/Cook.png" },
  { name: "Cook Rohan Patel", role: "Cook", rating: 4.0, reviews: "180+", image: "/images/demostaff/Cook.png" },
  { name: "Maria Gomez", role: "Bartender", rating: 4.9, reviews: "310+", image: "/images/demostaff/Bartender.png" },
  { name: "Maria Gomez", role: "Bartender", rating: 4.9, reviews: "310+", image: "/images/demostaff/Bartender.png" },
  { name: "Vikram Singh", role: "Waiter", rating: 4.5, reviews: "220+", image: "/images/demostaff/waiter.png" },
  { name: "Priya Das", role: "Cleaner", rating: 4.8, reviews: "150+", image: "/images/demostaff/Cleaner.png" },
];

export const cities: City[] = [
  { name: "New Delhi", image: "/images/cities/delhi.png" },
  { name: "Mumbai", image: "/images/cities/kolkata.png" },
  { name: "Bangalore", image: "/images/cities/bangalore.png" },
  { name: "Chennai", image: "/images/cities/delhi.png" },
  { name: "Kolkata", image: "/images/cities/kolkata.png" },
];

export const eventTypes = [
  { name: "Birthday Party", icon: FaCalendarAlt, image: "/images/event/birthday.png" },
  { name: "Dinner Parties", icon: MdOutlineLocalDining, image: "/images/event/Dinner.png" },
  { name: "Anniversaries", icon: FaStar, image: "/images/event/Anniversaries.png" },
  { name: "Corporate Event", icon: FaShoppingCart, image: "/images/event/Corporate.png" },
];

export const menuTypes = [
  { name: "North Indian", image: "/images/indianCuisines.jpg" },
  { name: "Continental", image: "/images/indianCuisines.jpg" },
  { name: "Live BBQ", image: "/images/indianCuisines.jpg" },
  { name: "Vrat Ka Khana", image: "/images/indianCuisines.jpg" },
];

export const testimonials: Testimonial[] = [
  { name: "Arjun S.", feedback: "The Chef and Waiter service for our anniversary was impeccable. Truly five-star dining at home!", photo: "/images/person.png" },
  { name: "Neha R.", feedback: "I booked a bartender for my house party. He was professional, quick, and made amazing cocktails. Highly recommend TOSTIFIY!", photo: "/images/person.png" },
  { name: "Gaurav P.", feedback: "Used the cleaner service after an event. The team was fast and thorough. Great value for money.", photo: "/images/person.png" },
];

// ---------------- SHARED COMPONENTS ----------------

// Generic Staff Card
export const StaffCard = ({ staff }: { staff: Staff }) => (
  <div className="flex-shrink-0 w-64">
    <div className="flex flex-col items-center p-4 bg-white rounded-xl transition duration-300 hover:shadow-xl w-full border border-gray-100 min-h-[250px] shadow-lg">
      <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 border-4 border-[#800020] overflow-hidden relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-gray-300"
          style={{ backgroundImage: `url(${staff.image})` }}
        />
      </div>

      <h3 className="font-semibold text-gray-800 text-center text-lg">{staff.name}</h3>
      <p className="text-sm font-medium text-[#800020] mb-2">{staff.role}</p>

      <div className="flex items-center text-sm mt-1">
        <FaStar className="text-yellow-500 mr-1" />
        <span className="font-bold text-gray-700">{staff.rating}</span>
        <span className="text-gray-500 ml-2">({staff.reviews})</span>
      </div>

      <a
        href={`/user/profile?id=${staff.name}`}
        className="mt-3 text-sm text-[#800020] hover:text-[#a00030] hover:underline font-semibold"
      >
        View Profile
      </a>
    </div>
  </div>
);

// Generic Horizontal Scroll Slider
export const HorizontalScrollSlider = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="w-full">
    <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white mb-8 uppercase tracking-wide">
      {title}
    </h2>
    <div className="flex overflow-x-auto gap-6 p-4 -mx-6 md:p-8 md:-mx-8 scrollbar-hide">
      {children}
    </div>
    {/* Custom CSS to hide the ugly scrollbar */}
    <style jsx global>{`
      .scrollbar-hide::-webkit-scrollbar {
          display: none;
      }
      .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
      }
    `}</style>
  </div>
);

// Menu Card
export const MenuCard = ({ menu }: { menu: { name: string; image: string } }) => (
  <a href={`/menu/${menu.name.replace(/\s/g, '-').toLowerCase()}`} className="flex-shrink-0 w-48 md:w-64 cursor-pointer transition transform hover:scale-[1.05]">
    <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
      <div
        className="h-40 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${menu.image})` }}
      />
      <div className="p-4 text-center">
        <p className="text-lg font-bold text-gray-800">{menu.name}</p>
      </div>
    </div>
  </a>
);

export const CityCard = ({ city }: { city: any }) => {
  const slug = city.name.replace(/\s+/g, "-").toLowerCase();

  return (
    <a
      href={`/city/${slug}`}
      className="flex-shrink-0 w-40 md:w-56 cursor-pointer transition transform hover:scale-[1.05]"
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
        <div
          className="h-32 w-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${city.image?.url})`, // ✅ FIX
          }}
        />

        <div className="p-3 text-center bg-[#800020]/90">
          <p className="text-md font-semibold text-white">
            {city.name}
          </p>
        </div>
      </div>
    </a>
  );
};


// Testimonial Card
export const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="flex-shrink-0 w-80 md:w-96">
    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 min-h-[220px] flex flex-col justify-between">
      <p className="text-gray-700 italic mb-4 text-base md:text-lg">
        "{testimonial.feedback}"
      </p>
      <div className="flex items-center mt-3 pt-4 border-t border-gray-100">
        <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 overflow-hidden">
          <div
            className="absolute inset-0 bg-full bg-center"
           
          />
        </div>
        <div>
          <p className="font-bold text-[#800020]">{testimonial.name}</p>
          <div className="flex text-yellow-500 text-sm">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Service Booking Card
export const ServiceBookingCard = ({ name, icon: Icon, price }: { name: string; icon: any; price: string }) => (
  <a href={`/book/${name.toLowerCase()}`} className="group block">
    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.03] hover:shadow-2xl border border-gray-100 min-h-[200px] justify-center text-center">
      <Icon className="text-5xl text-[#800020] mb-4 group-hover:text-[#a00030] transition-colors" />
      <h3 className="text-xl font-bold text-gray-800 mb-1">{name}</h3>
      <p className="text-sm text-gray-500">Starting at <span className="font-bold text-[#800020]">{price}</span></p>
      <button className="mt-3 text-sm font-semibold text-white bg-[#800020] px-4 py-2 rounded-full hover:bg-[#a00030] transition">
        Book Now
      </button>
    </div>
  </a>
);

export { GiCook, FaCalendarAlt, MdOutlineLocalDining, FaStar, FaShoppingCart, LuChefHat, FaGlassMartini, FaUserTie, GiVacuumCleaner };