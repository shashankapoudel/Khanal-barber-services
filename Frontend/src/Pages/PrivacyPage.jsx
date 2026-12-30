import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------
   THEME: "Navy & Champagne"
   Midnight #0A1428 | Navy #0F1D3A | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6 | Royal #1F4E9C
------------------------------------------------------------------- */

// TODO: check these details, and have the wording reviewed before publishing.
// Update the date whenever the policy changes, and add anything new you
// start collecting (for example analytics or a newsletter).
const BUSINESS = {
  name: "The Liverpool Street Barber Shop",
  address: "53 Liverpool Street, Hobart TAS 7000",
  email: "admin@theanalog26.com",
  updated: "30 December 2026",
};

const SECTIONS = [
  {
    title: "What we collect",
    body: [
      "When you book an appointment through our website we collect your name, your phone number, the service you choose and the date and time you want.",
      "When you use our contact form we collect your name, email address, phone number and the message you send us.",
      "We do not ask for payment card details on this website.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details to make and manage your booking, to contact you about it (for example if we need to change a time), and to reply to your enquiries.",
      "We do not sell your personal information, and we do not use it to send marketing unless you have asked us to.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "Bookings are recorded in Square, our appointment and payments provider, which stores your booking and customer record on our behalf.",
      "Our website and its server are run by hosting providers who process data on our behalf so that the site works.",
      "We only share your information with others where the law requires it.",
    ],
  },
  {
    title: "Browser storage",
    body: [
      "To make pages load faster, this website saves a small amount of data in your browser, such as our latest price list. This does not identify you.",
    ],
  },
  {
    title: "Keeping your information safe",
    body: [
      "We take reasonable steps to protect your information from loss, misuse and unauthorised access. Bookings are sent over a secure connection, and access to our booking system is limited to the shop.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep booking and customer details for as long as we need them to run the business and meet our legal obligations, and then delete or de-identify them.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it, by contacting us using the details below. We will respond as soon as we reasonably can.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
    ],
  },
];

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
.pv-display { font-family: 'Cormorant Garamond', serif; }
.pv-body { font-family: 'Montserrat', sans-serif; }
`;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.1 + i * 0.1,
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

const PrivacyPage = () => {
  return (
    <div className="pv-body relative min-h-screen overflow-hidden bg-[#0A1428] px-6 pb-24 pt-36 text-[#F5F0E6] md:pt-44">
      <style>{fontStyles}</style>

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-[#C6A45C]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-[#1F4E9C]/20 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        {/* ------------------------------ Heading ------------------------------ */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-14 text-center"
        >
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
            Your Information
          </p>
          <h1 className="pv-display text-5xl font-medium tracking-wide md:text-7xl">
            Privacy{" "}
            <span className="bg-gradient-to-r from-[#8A6D2F] via-[#F3E3B5] to-[#C6A45C] bg-clip-text italic text-transparent">
              Policy
            </span>
          </h1>
          <div className="mt-6">
            <GoldDivider />
          </div>
          <p className="pv-display mx-auto mt-6 max-w-xl text-xl italic text-[#E8D5A3]/80">
            How {BUSINESS.name} collects, uses and looks after your personal
            information.
          </p>
          <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.3em] text-[#F5F0E6]/40">
            Last updated {BUSINESS.updated}
          </p>
        </motion.div>

        {/* ------------------------------ Sections ------------------------------ */}
        <div className="space-y-6">
          {SECTIONS.map((section, i) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative border border-[#C6A45C]/25 bg-[#0F1D3A] p-7 md:p-9"
            >
              <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-[#C6A45C]/70" />

              <div className="flex items-baseline gap-4">
                <span className="pv-display text-3xl font-semibold text-[#C6A45C]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="pv-display text-2xl font-semibold tracking-wide md:text-3xl">
                  {section.title}
                </h2>
              </div>

              <div className="mt-4 space-y-3 text-sm font-light leading-relaxed text-[#F5F0E6]/75">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.section>
          ))}

          {/* Contact */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-[#C6A45C]/40 bg-gradient-to-b from-[#0F1D3A] to-[#0A1428] p-7 text-center md:p-9"
          >
            <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[#C6A45C]" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#C6A45C]" />

            <h2 className="pv-display text-3xl font-semibold tracking-wide">
              Questions about your privacy?
            </h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#F5F0E6]/75">
              {BUSINESS.name}
              <br />
              {BUSINESS.address}
            </p>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="mt-3 inline-block break-all text-sm font-medium text-[#E8D5A3] underline-offset-4 transition-colors hover:text-[#C6A45C] hover:underline"
            >
              {BUSINESS.email}
            </a>

            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-block border border-[#C6A45C]/60 px-9 py-3.5 text-xs font-medium uppercase tracking-[0.3em] text-[#F5F0E6] transition-all duration-500 hover:border-[#C6A45C] hover:bg-[#C6A45C]/10 hover:text-[#E8D5A3]"
              >
                Contact Us
              </Link>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
