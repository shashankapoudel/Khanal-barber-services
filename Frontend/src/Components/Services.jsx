// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import Booking from "./Booking";

// /* ------------------------------------------------------------------
//    THEME: "Obsidian & Champagne"
//    Obsidian #0A0A0B | Graphite #141416 | Champagne #C6A45C
//    Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6
// ------------------------------------------------------------------- */

// // Price list (AUD). Each card shows its first 3 items; "See More" opens
// // the full menu on the services page.
// const PREVIEW_COUNT = 3;

// const categories = [
//   {
//     image: "/Images/image3.png",
//     name: "Haircuts",
//     items: [
//       { name: "Skin Fade / Zero / Taper / Burst Fade", price: 50 },
//       { name: "Scissor Cut / Long Hair", price: 50 },
//       { name: "Buzz Cut", price: 30 },
//       { name: "Standard Cut", price: 45 },
//       { name: "Pensioner Cut", price: 40 },
//       { name: "Kids Cut, Under 5", price: 40 },
//     ],
//   },
//   {
//     image: "/Images/barber.jpg",
//     name: "Haircut & Beard Trim",
//     badge: "Best Value",
//     items: [
//       { name: "Skin Fade + Beard Trim & Line Up", price: 70 },
//       { name: "Haircut + Beard Trim & Line Up", price: 65 },
//       { name: "Buzz Cut + Beard Trim & Line Up", price: 60 },
//     ],
//   },
//   {
//     image: "/Images/image6.png",
//     name: "Beard Trim & Shave",
//     items: [
//       { name: "Beard Trim & Line Up, by Razor", price: 35 },
//       { name: "Head Shave, by Razor", price: 45 },
//       { name: "Face Shave, by Razor", price: 45 },
//       { name: "Head Shave, by Foil Shaver", price: 35 },
//       { name: "Face Shave, by Foil Shaver", price: 25 },
//     ],
//   },
// ];

// const fontStyles = `
// @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
// .sv-display { font-family: 'Cormorant Garamond', serif; }
// .sv-body { font-family: 'Montserrat', sans-serif; }
// `;

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-4">
//     <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C6A45C]" />
//     <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A45C]" />
//     <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C6A45C]" />
//   </div>
// );

// const Services = () => {
//   return (
//     <section className="sv-body relative w-full overflow-hidden bg-[#0A0A0B] px-6 py-24 text-[#F5F0E6] md:py-32 lg:px-12">
//       <style>{fontStyles}</style>

//       {/* Ambient glows */}
//       <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[#C6A45C]/10 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#5A1A24]/25 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl">
//         {/* ------------------------------ Heading ------------------------------ */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//           className="mb-16 text-center"
//         >
//           <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
//             What We Do
//           </p>
//           <h2 className="sv-display text-5xl font-medium tracking-wide md:text-7xl">
//             Our{" "}
//             <span className="bg-gradient-to-r from-[#8A6D2F] via-[#F3E3B5] to-[#C6A45C] bg-clip-text italic text-transparent">
//               Services
//             </span>
//           </h2>
//           <div className="mt-6">
//             <GoldDivider />
//           </div>
//         </motion.div>

//         {/* -------------------------------- Cards -------------------------------- */}
//         <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
//           {categories.map((cat, index) => {
//             const lowest = Math.min(...cat.items.map((i) => i.price));
//             const preview = cat.items.slice(0, PREVIEW_COUNT);
//             const hidden = cat.items.length - preview.length;

//             return (
//               <motion.div
//                 key={cat.name}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.2 }}
//                 transition={{
//                   duration: 0.9,
//                   delay: index * 0.15,
//                   ease: [0.22, 1, 0.36, 1],
//                 }}
//                 className="group relative flex h-full flex-col border border-[#C6A45C]/30 bg-gradient-to-b from-[#141416] to-[#0A0A0B] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A45C] hover:shadow-[0_20px_60px_rgba(198,164,92,0.2)]"
//               >
//                 {/* Corner accents */}
//                 <span className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l-2 border-t-2 border-[#C6A45C] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
//                 <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b-2 border-r-2 border-[#C6A45C] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

//                 {/* Image */}
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={cat.image}
//                     loading="lazy"
//                     alt={cat.name}
//                     className="h-72 w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-transparent" />

//                   {cat.badge && (
//                     <span className="absolute right-4 top-4 bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0A0A0B]">
//                       {cat.badge}
//                     </span>
//                   )}
//                 </div>

//                 {/* Body */}
//                 <div className="flex flex-1 flex-col p-8">
//                   <div className="flex items-end justify-between gap-4">
//                     <h3 className="sv-display text-3xl font-semibold leading-tight tracking-wide">
//                       {cat.name}
//                     </h3>
//                     <div className="shrink-0 text-right">
//                       <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#C6A45C]">
//                         From
//                       </p>
//                       <p className="sv-display text-4xl font-semibold leading-none text-[#E8D5A3]">
//                         ${lowest}
//                       </p>
//                     </div>
//                   </div>

//                   <span className="my-5 block h-px w-12 bg-[#C6A45C] transition-all duration-500 group-hover:w-24" />

//                   {/* Preview list */}
//                   <ul className="space-y-3">
//                     {preview.map((item) => (
//                       <li
//                         key={item.name}
//                         className="flex items-baseline gap-2 text-sm"
//                       >
//                         <span className="font-light text-[#F5F0E6]/85">
//                           {item.name}
//                         </span>
//                         <span className="mb-1 min-w-[12px] flex-1 border-b border-dotted border-[#C6A45C]/40" />
//                         <span className="sv-display text-lg font-semibold text-[#C6A45C]">
//                           ${item.price}
//                         </span>
//                       </li>
//                     ))}
//                   </ul>

//                   {/* Keeps card heights aligned */}
//                   <div className="mt-3 min-h-[20px]">
//                     {hidden > 0 && (
//                       <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#E8D5A3]/60">
//                         + {hidden} more
//                       </p>
//                     )}
//                   </div>

//                   <div className="mt-auto pt-6">
//                     <Booking />
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* ------------------------------ See more ------------------------------ */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.5 }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//           className="mt-16 flex justify-center"
//         >
//           <Link
//             to="/services"
//             className="group relative inline-flex items-center gap-4 overflow-hidden border border-[#C6A45C] px-12 py-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#E8D5A3] transition-colors duration-500 hover:text-[#0A0A0B]"
//           >
//             <span className="relative z-10">See More</span>
//             <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5">
//               →
//             </span>
//             <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3] transition-transform duration-500 group-hover:translate-x-0" />
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Services;

import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Booking from "./Booking";
import useServices from "../hooks/useServices";

/* ------------------------------------------------------------------
   THEME: "Obsidian & Champagne"
   Obsidian #0A0A0B | Graphite #141416 | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6

   Prices now come live from the backend (Square), via useServices().
   Only the look of each category card is set here.
------------------------------------------------------------------- */

const PREVIEW_COUNT = 3;

const CATEGORY_IMAGES = {
  Haircuts: "/Images/image3.png",
  "Haircut & Beard Trim": "/Images/image6.png",
  "Beard Trim & Shave": "/Images/image6.png",
};
const DEFAULT_IMAGE = "/Images/image3.png";

const CATEGORY_BADGES = {
  "Haircut & Beard Trim": "Best Value",
};

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
.sv-display { font-family: 'Cormorant Garamond', serif; }
.sv-body { font-family: 'Montserrat', sans-serif; }
`;

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-4">
    <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C6A45C]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A45C]" />
    <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C6A45C]" />
  </div>
);

const SkeletonCard = () => (
  <div className="h-[34rem] animate-pulse border border-[#C6A45C]/20 bg-[#141416]" />
);

const Services = () => {
  const { services, categories, loading, error } = useServices();

  const cards = categories.map((name) => ({
    name,
    image: CATEGORY_IMAGES[name] || DEFAULT_IMAGE,
    badge: CATEGORY_BADGES[name],
    items: services.filter((s) => s.category === name),
  }));

  return (
    <section className="sv-body relative w-full overflow-hidden bg-[#0A0A0B] px-6 py-24 text-[#F5F0E6] md:py-32 lg:px-12">
      <style>{fontStyles}</style>

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[#C6A45C]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#5A1A24]/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* ------------------------------ Heading ------------------------------ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
            What We Do
          </p>
          <h2 className="sv-display text-5xl font-medium tracking-wide md:text-7xl">
            Our{" "}
            <span className="bg-gradient-to-r from-[#8A6D2F] via-[#F3E3B5] to-[#C6A45C] bg-clip-text italic text-transparent">
              Services
            </span>
          </h2>
          <div className="mt-6">
            <GoldDivider />
          </div>
        </motion.div>

        {/* ------------------------- Loading / error ------------------------- */}
        {loading && (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {!loading && error && cards.length === 0 && (
          <p className="sv-display mx-auto max-w-md text-center text-xl italic text-[#E8D5A3]/80">
            Our prices are temporarily unavailable. Please check back shortly or
            call the shop.
          </p>
        )}

        {/* -------------------------------- Cards -------------------------------- */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((cat, index) => {
            const lowest = Math.min(...cat.items.map((i) => i.price));
            const preview = cat.items.slice(0, PREVIEW_COUNT);
            const hidden = cat.items.length - preview.length;

            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col border border-[#C6A45C]/30 bg-gradient-to-b from-[#141416] to-[#0A0A0B] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A45C] hover:shadow-[0_20px_60px_rgba(198,164,92,0.2)]"
              >
                {/* Corner accents */}
                <span className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l-2 border-t-2 border-[#C6A45C] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b-2 border-r-2 border-[#C6A45C] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={cat.image}
                    loading="lazy"
                    alt={cat.name}
                    className="h-72 w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-transparent" />

                  {cat.badge && (
                    <span className="absolute right-4 top-4 bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0A0A0B]">
                      {cat.badge}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="sv-display text-3xl font-semibold leading-tight tracking-wide">
                      {cat.name}
                    </h3>
                    <div className="shrink-0 text-right">
                      <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#C6A45C]">
                        From
                      </p>
                      <p className="sv-display text-4xl font-semibold leading-none text-[#E8D5A3]">
                        ${lowest}
                      </p>
                    </div>
                  </div>

                  <span className="my-5 block h-px w-12 bg-[#C6A45C] transition-all duration-500 group-hover:w-24" />

                  {/* Preview list */}
                  <ul className="space-y-3">
                    {preview.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-baseline gap-2 text-sm"
                      >
                        <span className="font-light text-[#F5F0E6]/85">
                          {item.name}
                        </span>
                        <span className="mb-1 min-w-[12px] flex-1 border-b border-dotted border-[#C6A45C]/40" />
                        <span className="sv-display text-lg font-semibold text-[#C6A45C]">
                          ${item.price}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Keeps card heights aligned */}
                  <div className="mt-3 min-h-[20px]">
                    {hidden > 0 && (
                      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#E8D5A3]/60">
                        + {hidden} more
                      </p>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <Booking />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ------------------------------ See more ------------------------------ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex justify-center"
        >
          <Link
            to="/services"
            className="group relative inline-flex items-center gap-4 overflow-hidden border border-[#C6A45C] px-12 py-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#E8D5A3] transition-colors duration-500 hover:text-[#0A0A0B]"
          >
            <span className="relative z-10">See More</span>
            <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5">
              →
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3] transition-transform duration-500 group-hover:translate-x-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
