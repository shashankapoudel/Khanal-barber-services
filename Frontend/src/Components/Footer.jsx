import React from "react";
import { SlSocialFacebook, SlSocialInstagram } from "react-icons/sl";
import { PiTiktokLogoLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import Booking from "./Booking";

/* ------------------------------------------------------------------
   THEME: "Navy & Champagne"
   Midnight #0A1428 | Navy #0F1D3A | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6
------------------------------------------------------------------- */

const CONTACT = {
  addressLine1: "53 Liverpool Street",
  addressLine2: "Hobart TAS 7000",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=53+Liverpool+Street+Hobart+TAS+7000",
  // TODO: confirm the number. "+0423678990" is not a valid format, so I
  // assumed an Australian mobile: 0423 678 990 / +61 423 678 990.
  phoneDisplay: "0423 678 990",
  phoneLink: "+61423678990",
  email: "admin@theanalog26.com",
};

// TODO: replace with the shop's real social pages (these are still the old ones)
const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/himalayascraftnepal/",
    icon: <SlSocialFacebook />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/himalayascraftnepal/",
    icon: <SlSocialInstagram />,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@himalayascraftnepal/",
    icon: <PiTiktokLogoLight />,
  },
];

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services & Pricing", path: "/services" },
  { name: "Contact Us", path: "/contact" },
];

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
.ftr-display { font-family: 'Cormorant Garamond', serif; }
.ftr-body { font-family: 'Montserrat', sans-serif; }
`;

const BOOK_BTN =
  "group relative mt-6 overflow-hidden rounded-full border border-[#C6A45C] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E8D5A3] transition-colors duration-500 hover:text-[#0A1428]";

const Heading = ({ children }) => (
  <h2 className="ftr-body mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C6A45C]">
    {children}
  </h2>
);

const Footer = () => {
  return (
    <footer className="ftr-body relative bg-[#0A1428] text-[#F5F0E6]">
      <style>{fontStyles}</style>

      {/* Gold hairline with centre diamond */}
      <div className="flex items-center justify-center gap-4 pt-1">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C6A45C]/60" />
        <span className="h-2 w-2 rotate-45 bg-[#C6A45C]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C6A45C]/60" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* Brand */}
        <div className="mb-12 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
            The Liverpool Street
          </p>
          <h2 className="ftr-display mt-2 text-4xl font-semibold tracking-[0.22em] text-[#F5F0E6] md:text-5xl">
            BARBER SHOP
          </h2>
          <p className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C6A45C]/70" />
            <span className="text-[9px] font-medium uppercase tracking-[0.5em] text-[#F5F0E6]/50">
              By
            </span>
            <span className="ftr-display text-2xl font-medium italic tracking-wider text-[#E8D5A3]">
              Analog
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C6A45C]/70" />
          </p>
          {/* Barber-pole stripe accent */}
          {/* <span className="mx-auto mt-4 flex h-[2px] w-40 overflow-hidden rounded-full">
            <span className="flex-1 bg-[#B3202E]" />
            <span className="flex-1 bg-[#F5F0E6]" />
            <span className="flex-1 bg-[#1F4E9C]" />
            <span className="flex-1 bg-[#B3202E]" />
            <span className="flex-1 bg-[#F5F0E6]" />
            <span className="flex-1 bg-[#1F4E9C]" />
          </span> */}
          <p className="ftr-display mt-4 text-lg italic text-[#E8D5A3]/80">
            Classic cuts, modern style.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:text-left">
          {/* Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <Heading>Contact</Heading>
            <ul className="space-y-2.5 text-sm font-light text-[#F5F0E6]/75">
              <li>
                <a
                  href={CONTACT.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block leading-relaxed transition-colors duration-300 hover:text-[#E8D5A3]"
                >
                  {CONTACT.addressLine1}
                  <br />
                  {CONTACT.addressLine2}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneLink}`}
                  className="transition-colors duration-300 hover:text-[#E8D5A3]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all transition-colors duration-300 hover:text-[#E8D5A3]"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>

            <Booking buttonClassName={BOOK_BTN} />
          </div>

          {/* Links */}
          <div>
            <Heading>Explore</Heading>
            <ul className="space-y-2.5 text-sm font-light">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#F5F0E6]/75 transition-all duration-300 hover:pl-1 hover:text-[#E8D5A3]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <Heading>Follow Us</Heading>
            <div className="flex justify-center gap-3 sm:justify-start">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A45C]/40 text-lg text-[#C6A45C] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A45C] hover:bg-[#C6A45C] hover:text-[#0A1428] hover:shadow-[0_8px_24px_rgba(198,164,92,0.35)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#C6A45C]/15">
        <div className="flex flex-col items-center justify-center gap-2 px-6 py-5 text-[11px] font-light uppercase tracking-[0.2em] text-[#F5F0E6]/50 sm:flex-row sm:gap-5">
          <p>
            © {new Date().getFullYear()} The Liverpool Street Barber Shop. All
            rights reserved.
          </p>
          <Link
            to="/privacy"
            className="text-[#E8D5A3]/80 transition-colors duration-300 hover:text-[#C6A45C]"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
