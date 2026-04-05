// "use client";

// import { FaStar, FaArrowRight } from "react-icons/fa";

// export interface Staff {
//   id: string;
//   name: string;
//   role: string;
//   rating: number;
//   reviews: string;
//   image: string;
// }

// // Fixed the arrow function syntax here
// export const StaffCard = ({ staff }: { staff: Staff }) => {
//   console.log("Staff: ", staff);
//   return (
//     <div className="flex-shrink-0 w-full group perspective-1000">
//       <div className="relative flex flex-col items-center p-8 bg-card backdrop-blur-xl rounded-[3rem] border border-border transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-primary/40 hover:-translate-y-3 hover:shadow-2xl min-h-[380px] overflow-hidden">

//         {/* Dynamic Background Glow */}
//         <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-orange/10 blur-[60px] group-hover:bg-brand-orange/20 transition-colors duration-700" />

//         {/* Profile Image with "Ring of Excellence" */}
//         <div className="relative mb-6">
//           <div className="w-32 h-32 p-1.5 rounded-full bg-gradient-to-tr from-brand-orange via-brand-pink to-brand-green group-hover:rotate-180 transition-transform duration-1000">
//             <div className="w-full h-full rounded-full bg-muted overflow-hidden relative">
//               <img
//                 src={staff.image || "https://via.placeholder.com/150"}
//                 alt={staff.name}
//                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-700"
//               />
//             </div>
//           </div>
//           {/* Verification Badge */}
//           <div className="absolute bottom-1 right-1 bg-primary text-primary-foreground p-1.5 rounded-full border-4 border-card shadow-lg">
//             <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
//               <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 10.586l3.293-3.293a1 1 0 111.414 1.414z" />
//             </svg>
//           </div>
//         </div>

//         {/* Text Info */}
//         <div className="text-center space-y-1 mb-6">
//           <h3 className="text-foreground text-2xl font-black tracking-tighter group-hover:text-primary transition-colors">
//             {staff.name}
//           </h3>
//           <div className="inline-block px-3 py-0.5 rounded-full bg-brand-green/10 border border-brand-green/20">
//             <p className="text-[10px] font-black text-brand-green uppercase tracking-[0.2em]">
//               {staff.role}
//             </p>
//           </div>
//         </div>

//         {/* Rating Section */}
//         <div className="flex items-center justify-between w-full px-4 py-3 bg-white/5 rounded-2xl border border-white/5 group-hover:border-brand-orange/20 transition-colors">
//           <div className="flex items-center">
//             <FaStar className="text-primary text-sm mr-1.5" />
//             <span className="font-black text-foreground text-base">{staff.rating}</span>
//           </div>
//           <div className="h-4 w-[1px] bg-white/10" />
//           <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
//             {staff.reviews} Reviews
//           </span>
//         </div>

//         {/* Action CTA */}
//         <a
//           href={`/user/profile?id=${staff.id}`}
//           className="mt-8 w-full py-4 rounded-2xl bg-primary text-primary-foreground font-black text-sm hover:brightness-110 flex items-center justify-center gap-2 transition-all duration-300 group/btn"
//         >
//           VIEW PROFILE
//           <FaArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
//         </a>
//       </div>
//     </div>
//   );
// };
