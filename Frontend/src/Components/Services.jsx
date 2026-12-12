// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import Booking from "./Booking";
// import useServices from "../hooks/useServices";

// /* ------------------------------------------------------------------
//    THEME: "Obsidian & Champagne"
//    Obsidian #0A0A0B | Graphite #141416 | Champagne #C6A45C
//    Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6

//    Prices now come live from the backend (Square), via useServices().
//    Only the look of each category card is set here.
// ------------------------------------------------------------------- */

// const PREVIEW_COUNT = 3;

// const CATEGORY_IMAGES = {
//   Haircuts: "/Images/image3.png",
//   "Haircut & Beard Trim": "/Images/image6.png",
//   "Beard Trim & Shave": "/Images/image6.png",
// };
// const DEFAULT_IMAGE = "/Images/image3.png";

// const CATEGORY_BADGES = {
//   "Haircut & Beard Trim": "Best Value",
// };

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

// const SkeletonCard = () => (
//   <div className="h-[34rem] animate-pulse border border-[#C6A45C]/20 bg-[#141416]" />
// );

// const Services = () => {
//   const { services, categories, loading, error } = useServices();

//   const cards = categories.map((name) => ({
//     name,
//     image: CATEGORY_IMAGES[name] || DEFAULT_IMAGE,
//     badge: CATEGORY_BADGES[name],
//     items: services.filter((s) => s.category === name),
//   }));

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

//         {/* ------------------------- Loading / error ------------------------- */}
//         {loading && (
//           <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
//             <SkeletonCard />
//             <SkeletonCard />
//             <SkeletonCard />
//           </div>
//         )}

//         {!loading && error && cards.length === 0 && (
//           <p className="sv-display mx-auto max-w-md text-center text-xl italic text-[#E8D5A3]/80">
//             Our prices are temporarily unavailable. Please check back shortly or
//             call the shop.
//           </p>
//         )}

//         {/* -------------------------------- Cards -------------------------------- */}
//         <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
//           {cards.map((cat, index) => {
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
//                         key={item.id}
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

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { BsTelephoneOutbound } from "react-icons/bs";
import useServices from "../hooks/useServices";

/* ------------------------------------------------------------------
   THEME: "Navy & Champagne"
   Midnight #0A1428 | Navy #0F1D3A | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6

   Services, prices and combo savings now come live from the backend
   (Square), via useServices().
------------------------------------------------------------------- */

// TODO: confirm the shop's number
const PHONE_DISPLAY = "0423 678 990";
const PHONE_LINK = "+61423678990";

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
.sv-display { font-family: 'Cormorant Garamond', serif; }
.sv-body { font-family: 'Montserrat', sans-serif; }
`;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.1 + i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-4">
    <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C6A45C]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A45C]" />
    <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C6A45C]" />
  </div>
);

const SaveBadge = ({ amount }) => (
  <span className="inline-block border border-[#C6A45C]/60 bg-[#C6A45C]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E8D5A3]">
    You save ${amount}
  </span>
);

const ServicePage = () => {
  const { services, categories, loading, error } = useServices();
  const [active, setActive] = useState("All");

  const tabs = ["All", ...categories];

  const visible = services.filter(
    (s) => active === "All" || s.category === active,
  );
  const featured = services.filter((s) => s.featured && s.separate);

  return (
    <div className="sv-body relative min-h-screen overflow-hidden bg-[#0A1428] px-6 pb-24 pt-36 text-[#F5F0E6] md:pt-44">
      <style>{fontStyles}</style>

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-[#C6A45C]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-[#1F4E9C]/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* ------------------------------ Heading ------------------------------ */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-14 text-center"
        >
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
            Services &amp; Pricing
          </p>
          <h1 className="sv-display text-5xl font-medium tracking-wide md:text-7xl">
            The{" "}
            <span className="bg-gradient-to-r from-[#8A6D2F] via-[#F3E3B5] to-[#C6A45C] bg-clip-text italic text-transparent">
              Menu
            </span>
          </h1>
          <div className="mt-6">
            <GoldDivider />
          </div>
          <p className="sv-display mx-auto mt-6 max-w-xl text-xl italic text-[#E8D5A3]/80">
            Every service finished with a hot towel · Walk-ins welcome
          </p>
        </motion.div>

        {/* ------------------------- Loading / error ------------------------- */}
        {loading && (
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse border border-[#C6A45C]/15 bg-[#0F1D3A]"
              />
            ))}
          </div>
        )}

        {!loading && error && services.length === 0 && (
          <p className="sv-display mx-auto max-w-md text-center text-xl italic text-[#E8D5A3]/80">
            Our prices are temporarily unavailable. Please check back shortly or
            call the shop.
          </p>
        )}

        {!loading && services.length > 0 && (
          <>
            {/* ----------------------------- Featured ----------------------------- */}
            {featured.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={1}
                className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {featured.map((s) => (
                  <div
                    key={s.id}
                    className="group relative overflow-hidden border border-[#C6A45C]/40 bg-gradient-to-br from-[#0F1D3A] to-[#0A1428] p-8 transition-all duration-500 hover:border-[#C6A45C] hover:shadow-[0_0_50px_rgba(198,164,92,0.18)] md:p-10"
                  >
                    <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[#C6A45C]" />
                    <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#C6A45C]" />

                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C6A45C]">
                      Combo Deal
                    </p>
                    <h3 className="sv-display text-3xl font-semibold leading-tight tracking-wide md:text-4xl">
                      {s.name}
                    </h3>

                    <div className="mt-6 flex items-end justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="sv-display text-5xl font-semibold leading-none text-[#E8D5A3]">
                          ${s.price}
                        </span>
                        <span className="sv-display text-xl text-[#F5F0E6]/40 line-through">
                          ${s.separate}
                        </span>
                      </div>
                      <SaveBadge amount={s.separate - s.price} />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* ------------------------------ Tabs ------------------------------ */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mb-12 flex flex-wrap items-center justify-center gap-2"
            >
              {tabs.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 ${
                    active === cat
                      ? "text-[#0A1428]"
                      : "text-[#F5F0E6]/70 hover:text-[#C6A45C]"
                  }`}
                >
                  {active === cat && (
                    <motion.span
                      layoutId="service-tab"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </motion.div>

            {/* ---------------------------- Menu list ---------------------------- */}
            <div className="border-y border-[#C6A45C]/25">
              <AnimatePresence mode="popLayout">
                {visible.map((s, i) => (
                  <motion.div
                    key={s.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, delay: i * 0.04 }}
                    className="group border-b border-[#C6A45C]/10 py-6 last:border-none"
                  >
                    <div className="flex items-baseline gap-3">
                      <h3 className="sv-display text-xl font-semibold tracking-wide transition-colors duration-300 group-hover:text-[#E8D5A3] md:text-3xl">
                        {s.name}
                      </h3>
                      {/* dotted leader */}
                      <span className="mb-1.5 min-w-[20px] flex-1 border-b border-dotted border-[#C6A45C]/40" />
                      {s.separate && (
                        <span className="sv-display text-lg text-[#F5F0E6]/35 line-through md:text-xl">
                          ${s.separate}
                        </span>
                      )}
                      <span className="sv-display text-2xl font-semibold text-[#C6A45C] md:text-3xl">
                        ${s.price}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#F5F0E6]/40">
                        {s.category}
                      </p>
                      {s.separate && (
                        <SaveBadge amount={s.separate - s.price} />
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <p className="mt-6 text-center text-[11px] font-light uppercase tracking-[0.2em] text-[#F5F0E6]/40">
              All prices in AUD
            </p>
          </>
        )}

        {/* ------------------------------- CTA ------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-24 overflow-hidden border border-[#C6A45C]/40 bg-[#0F1D3A] px-8 py-14 text-center md:px-16"
        >
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#1F4E9C]/30 blur-3xl" />
          <span className="pointer-events-none absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-[#C6A45C]" />
          <span className="pointer-events-none absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-[#C6A45C]" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-[#C6A45C]" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-[#C6A45C]" />

          <div className="relative">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
              Reserve Your Chair
            </p>
            <h2 className="sv-display text-4xl font-medium tracking-wide md:text-5xl">
              Ready for a sharper you?
            </h2>
            <p className="sv-display mx-auto mt-4 max-w-md text-lg italic text-[#E8D5A3]/80">
              Walk-ins welcome, or call the shop to book your appointment.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`tel:${PHONE_LINK}`}
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] px-9 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#0A1428] transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(198,164,92,0.45)]"
              >
                <BsTelephoneOutbound className="relative z-10" />
                <span className="relative z-10">{PHONE_DISPLAY}</span>
                <span className="absolute inset-0 -translate-x-full bg-[#F3E3B5] transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <Link
                to="/contact"
                className="border border-[#C6A45C]/60 px-9 py-4 text-xs font-medium uppercase tracking-[0.3em] text-[#F5F0E6] transition-all duration-500 hover:border-[#C6A45C] hover:bg-[#C6A45C]/10 hover:text-[#E8D5A3]"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicePage;
