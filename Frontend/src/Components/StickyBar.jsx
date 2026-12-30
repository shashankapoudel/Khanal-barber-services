import React from "react";
import { motion } from "framer-motion";
import { BsTelephoneOutbound } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineCalendar } from "react-icons/hi";
import Booking from "./Booking";

/* ------------------------------------------------------------------
   Sticky Call + Book bar. Shows only on phones (hidden from md up).

   THEME: "Navy & Champagne"
   Midnight #0A1428 | Navy #0F1D3A | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6

   Usage: render it once at the very end of your app, after <Footer />,
   inside the router:   <Footer />  <StickyBar />
------------------------------------------------------------------- */

// TODO: confirm the shop's number (and that it has WhatsApp)
const PHONE_DISPLAY = "0423 678 990";
const PHONE_LINK = "+61423678990";
const WHATSAPP_NUMBER = "0423 678 990"; // international format, digits only, no + or leading 0

// What the Book button does:
//   "form"     -> opens the booking form (needs the Square booking plan)
//   "whatsapp" -> opens WhatsApp with a ready-made message to the shop
const BOOK_MODE = "form";

const WHATSAPP_MESSAGE =
  "Hi, I'd like to book an appointment at The Liverpool Street Barber Shop.";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&display=swap');
.sb-body { font-family: 'Montserrat', sans-serif; }
`;

const CALL_BTN =
  "flex w-full items-center justify-center gap-2 border border-[#C6A45C]/70 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8D5A3] transition-colors duration-300 active:bg-[#C6A45C]/15";

const BOOK_BTN =
  "group relative flex w-full items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A1428]";

const StickyBar = () => {
  return (
    <>
      <style>{fontStyles}</style>

      {/* Spacer so the bar never covers the bottom of the footer */}
      <div className="h-[4.5rem] bg-[#0A1428] md:hidden" />

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="sb-body fixed inset-x-0 bottom-0 z-40 border-t border-[#C6A45C]/40 bg-[#0A1428]/95 px-3 pt-3 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-3">
          {/* Call */}
          <a
            href={`tel:${PHONE_LINK}`}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className={CALL_BTN}
          >
            <BsTelephoneOutbound size={14} />
            Call
          </a>

          {/* Book */}
          {BOOK_MODE === "whatsapp" ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={BOOK_BTN}
            >
              <FaWhatsapp size={16} />
              Book on WhatsApp
            </a>
          ) : (
            <Booking
              buttonClassName={BOOK_BTN}
              buttonLabel={
                <span className="flex items-center justify-center gap-2">
                  <HiOutlineCalendar size={16} />
                  Book Now
                </span>
              }
            />
          )}
        </div>
      </motion.div>
    </>
  );
};

export default StickyBar;
