// import React, { useState } from "react";
// import DatePicker from "react-datepicker";
// import { createPortal } from "react-dom";
// import "react-datepicker/dist/react-datepicker.css";
// import BASE_URL from "../Config/api";

// const Booking = ({ serviceName }) => {
//   const [showModal, setShowModal] = useState(false);

//   const [name, setName] = useState("");
//   const [date, setDate] = useState(new Date());
//   const [time, setTime] = useState("");
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);

//   const slots = [
//     "10:00 AM",
//     "11:00 AM",
//     "12:00 PM",
//     "1:00 PM",
//     "2:00 PM",
//     "3:00 PM",
//   ];

//   const handleBooking = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(`${BASE_URL}/booking/create`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ name, email, serviceName, date, time }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         throw new Error(data.message || "Booking failed");
//       }
//       alert("Booking created successfully");
//       const message = `
// Hello, I would like to book an appointment.

// Service: ${serviceName}
// Name: ${name}
// Date: ${date.toDateString()}
// Time: ${time}
//     `;
//       const whatsappNumber = "9779812345678";

//       const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

//       window.open(url, "_blank");
//       setShowModal(false);
//       setName("");
//       setEmail("");
//       setTime("");
//       setDate(new Date());
//     } catch (error) {
//       alert(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const modal = (
//     <div
//       className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
//       onClick={() => setShowModal(false)}
//     >
//       <div
//         className="bg-[#2A2F31] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-[#C6A45C]/20"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="bg-[#1B1F21] p-5 text-center border-b border-[#C6A45C]/20">
//           <h2 className="text-white text-2xl font-bold font-orbitron">
//             Book Appointment
//           </h2>
//           <p className="text-[#C6A45C] text-sm mt-1">{serviceName}</p>
//         </div>

//         <div className="p-6 flex flex-col gap-4">
//           <input
//             type="text"
//             placeholder="Your Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
//           />

//           <input
//             type="email"
//             placeholder="Your Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
//           />

//           <DatePicker
//             selected={date}
//             onChange={(d) => setDate(d)}
//             minDate={new Date()}
//             className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
//           />

//           <div>
//             <p className="text-gray-300 text-sm mb-2">Select Time</p>

//             <div className="grid grid-cols-3 gap-2">
//               {slots.map((slot) => (
//                 <button
//                   key={slot}
//                   onClick={() => setTime(slot)}
//                   className={`p-2 rounded-lg border text-sm ${
//                     time === slot
//                       ? "bg-[#C6A45C] text-black"
//                       : "border-gray-500 text-white"
//                   }`}
//                 >
//                   {slot}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="flex gap-3 mt-4">
//             <button
//               onClick={() => setShowModal(false)}
//               className="w-full border border-gray-500 text-white py-3 rounded-xl hover:bg-gray-700"
//             >
//               Cancel
//             </button>

//             <button
//               onClick={handleBooking}
//               disabled={!name || !time}
//               className="w-full bg-[#C6A45C] text-black font-bold py-3 rounded-xl disabled:opacity-50"
//             >
//               Continue
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <button
//         onClick={() => setShowModal(true)}
//         className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0A0A0B] transition-all duration-500 hover:shadow-[0_0_28px_rgba(198,164,92,0.55)] sm:block"
//       >
//         <span className="relative z-10">Book Now</span>
//         <span className="absolute inset-0 -translate-x-full bg-[#F3E3B5] transition-transform duration-500 group-hover:translate-x-0" />
//       </button>

//       {showModal && createPortal(modal, document.body)}
//     </>
//   );
// };

// export default Booking;

import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import "react-datepicker/dist/react-datepicker.css";
import BASE_URL from "../Config/api";

/* ------------------------------------------------------------------
   THEME: "Obsidian & Champagne"
   Obsidian #0A0A0B | Graphite #141416 | Champagne #C6A45C
   Pale Gold #E8D5A3 | Bronze #8A6D2F | Ivory #F5F0E6
------------------------------------------------------------------- */

// Price list (AUD). The `id` values are sent to the backend, which maps them
// to the matching Square service. Keep them in sync with the server file.
const SERVICES = [
  {
    id: "skin-fade",
    category: "Haircuts",
    name: "Skin Fade / Zero / Taper / Burst Fade",
    price: 50,
  },
  {
    id: "scissor-cut",
    category: "Haircuts",
    name: "Scissor Cut / Long Hair",
    price: 50,
  },
  { id: "buzz-cut", category: "Haircuts", name: "Buzz Cut", price: 30 },
  {
    id: "pensioner-cut",
    category: "Haircuts",
    name: "Pensioner Cut",
    price: 40,
  },
  {
    id: "kids-cut",
    category: "Haircuts",
    name: "Kids Cut, Under 5",
    price: 40,
  },

  {
    id: "skin-fade-beard",
    category: "Haircut & Beard Trim",
    name: "Skin Fade + Beard Trim & Line Up",
    price: 70,
    separate: 85,
  },
  {
    id: "haircut-beard",
    category: "Haircut & Beard Trim",
    name: "Haircut + Beard Trim & Line Up",
    price: 65,
    separate: 80,
  },
  {
    id: "buzz-beard",
    category: "Haircut & Beard Trim",
    name: "Buzz Cut + Beard Trim & Line Up",
    price: 60,
    separate: 65,
  },

  {
    id: "beard-razor",
    category: "Beard Trim & Shave",
    name: "Beard Trim & Line Up, by Razor",
    price: 35,
  },
  {
    id: "head-shave-razor",
    category: "Beard Trim & Shave",
    name: "Head Shave, by Razor",
    price: 45,
  },
  {
    id: "face-shave-razor",
    category: "Beard Trim & Shave",
    name: "Face Shave, by Razor",
    price: 45,
  },
  {
    id: "head-shave-foil",
    category: "Beard Trim & Shave",
    name: "Head Shave, by Foil Shaver",
    price: 35,
  },
  {
    id: "face-shave-foil",
    category: "Beard Trim & Shave",
    name: "Face Shave, by Foil Shaver",
    price: 25,
  },
];

const CATEGORIES = [...new Set(SERVICES.map((s) => s.category))];

// TODO: set the shop's real appointment times
const SLOTS = [
  { label: "10:00 AM", hour: 10 },
  { label: "11:00 AM", hour: 11 },
  { label: "12:00 PM", hour: 12 },
  { label: "1:00 PM", hour: 13 },
  { label: "2:00 PM", hour: 14 },
  { label: "3:00 PM", hour: 15 },
];

const fontStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
.bk-display { font-family: 'Cormorant Garamond', serif; }
.bk-body { font-family: 'Montserrat', sans-serif; }

/* react-datepicker, dark gold theme */
.bk-body .react-datepicker-wrapper { width: 100%; }
.bk-body .react-datepicker { background:#141416; border:1px solid rgba(198,164,92,.45); font-family:'Montserrat',sans-serif; color:#F5F0E6; border-radius:0; }
.bk-body .react-datepicker__header { background:#0A0A0B; border-bottom:1px solid rgba(198,164,92,.3); border-radius:0; }
.bk-body .react-datepicker__current-month,
.bk-body .react-datepicker__day-name,
.bk-body .react-datepicker__day { color:#F5F0E6; }
.bk-body .react-datepicker__current-month { font-family:'Cormorant Garamond',serif; font-size:1.1rem; letter-spacing:.1em; }
.bk-body .react-datepicker__day:hover { background:rgba(198,164,92,.25); border-radius:0; }
.bk-body .react-datepicker__day--selected,
.bk-body .react-datepicker__day--keyboard-selected { background:#C6A45C; color:#0A0A0B; border-radius:0; }
.bk-body .react-datepicker__day--disabled { color:rgba(245,240,230,.25); }
.bk-body .react-datepicker__navigation-icon::before { border-color:#C6A45C; }
.bk-body .react-datepicker__triangle { display:none; }
`;

const labelClass =
  "mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A45C]";

const fieldClass =
  "w-full border border-[#F5F0E6]/15 bg-[#0A0A0B] px-4 py-3.5 text-sm text-[#F5F0E6] placeholder-[#F5F0E6]/30 outline-none transition-colors duration-300 focus:border-[#C6A45C]";

const toYMD = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

// Accepts formats like 0400 811 122, 0400-811-122 or +61 400 811 122
const isValidPhone = (v) => {
  if (!/^[+\d\s()-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
};

/**
 * Props:
 *  - serviceName (optional): pre-selects the service if the name matches one in the list
 *  - buttonClassName (optional): override the trigger button styling
 *  - buttonLabel (optional): override the trigger button text
 */
const Booking = ({
  serviceName,
  buttonClassName,
  buttonLabel = "Book Now",
}) => {
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");

  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [error, setError] = useState("");

  const service = SERVICES.find((s) => s.id === serviceId);

  const openModal = () => {
    const preselected = SERVICES.find(
      (s) => s.name.toLowerCase() === (serviceName || "").toLowerCase(),
    );
    setServiceId(preselected ? preselected.id : "");
    setStatus("idle");
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    if (status === "success") {
      setName("");
      setPhone("");
      setServiceId("");
      setTime("");
      setDate(new Date());
      setStatus("idle");
    }
  };

  // Lock page scroll while the modal is open
  useEffect(() => {
    if (!showModal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showModal]);

  // Disable time slots that have already passed today
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const slotDisabled = (slot) => isToday && slot.hour <= now.getHours();

  // Clear the chosen time if it becomes unavailable after changing the date
  useEffect(() => {
    const chosen = SLOTS.find((s) => s.label === time);
    if (chosen && slotDisabled(chosen)) setTime("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const canSubmit =
    name.trim() &&
    isValidPhone(phone) &&
    service &&
    time &&
    status !== "loading";

  const handleBooking = async () => {
    try {
      setError("");
      setStatus("loading");

      const res = await fetch(`${BASE_URL}/booking/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          serviceId: service.id,
          serviceName: service.name,
          price: service.price,
          date: toYMD(date), // e.g. 2026-12-04
          time, // e.g. "10:00 AM"
        }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON response */
      }
      if (!res.ok)
        throw new Error(data.message || "Booking failed. Please try again.");

      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  const modal = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bk-body fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={closeModal}
    >
      <style>{fontStyles}</style>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-[#C6A45C]/50 bg-gradient-to-b from-[#141416] to-[#0A0A0B] text-[#F5F0E6] shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Corner accents */}
        <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[#C6A45C]" />
        <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-[#C6A45C]" />

        {/* Close */}
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#C6A45C] transition-colors hover:bg-[#C6A45C]/10"
        >
          ✕
        </button>

        {status === "success" ? (
          /* ------------------------------ Success ------------------------------ */
          <div className="flex flex-col items-center px-8 py-14 text-center">
            <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A45C] text-2xl text-[#C6A45C]">
              ✓
            </span>
            <h2 className="bk-display text-4xl font-semibold text-[#E8D5A3]">
              Booking Confirmed
            </h2>
            <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-[#F5F0E6]/70">
              Thank you, {name.split(" ")[0]}. We have reserved your chair. We
              will use {phone} if we need to reach you.
            </p>

            <div className="mt-8 w-full space-y-3 border border-[#C6A45C]/30 bg-[#0A0A0B] p-5 text-left text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#F5F0E6]/50">Service</span>
                <span className="text-right">{service?.name}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#F5F0E6]/50">Date</span>
                <span>{date.toDateString()}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#F5F0E6]/50">Time</span>
                <span>{time}</span>
              </div>
              <div className="flex justify-between gap-4 border-t border-[#C6A45C]/20 pt-3">
                <span className="text-[#F5F0E6]/50">Price</span>
                <span className="bk-display text-xl font-semibold text-[#E8D5A3]">
                  ${service?.price}
                </span>
              </div>
            </div>

            <button
              onClick={closeModal}
              className="mt-8 w-full border border-[#C6A45C] py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[#E8D5A3] transition-colors hover:bg-[#C6A45C] hover:text-[#0A0A0B]"
            >
              Done
            </button>
          </div>
        ) : (
          /* -------------------------------- Form -------------------------------- */
          <>
            <div className="border-b border-[#C6A45C]/25 px-8 pb-6 pt-9 text-center">
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.5em] text-[#C6A45C]">
                Reserve Your Chair
              </p>
              <h2 className="bk-display text-4xl font-semibold tracking-wide">
                Book Appointment
              </h2>
            </div>

            <div className="flex flex-col gap-5 px-8 py-7">
              {/* Name */}
              <div>
                <label className={labelClass}>Your Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="0400 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={fieldClass}
                />
              </div>

              {/* Service */}
              <div>
                <label className={labelClass}>Service</label>
                <div className="relative">
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {CATEGORIES.map((cat) => (
                      <optgroup key={cat} label={cat}>
                        {SERVICES.filter((s) => s.category === cat).map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#C6A45C]">
                    ▼
                  </span>
                </div>

                {/* Price appears automatically */}
                <AnimatePresence initial={false}>
                  {service && (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex items-center justify-between gap-4 border border-[#C6A45C]/40 bg-[#C6A45C]/5 px-4 py-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A45C]">
                          Price
                        </span>
                        <div className="flex items-baseline gap-3">
                          {service.separate && (
                            <span className="bk-display text-lg text-[#F5F0E6]/35 line-through">
                              ${service.separate}
                            </span>
                          )}
                          <span className="bk-display text-3xl font-semibold leading-none text-[#E8D5A3]">
                            ${service.price}
                          </span>
                          {service.separate && (
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A45C]">
                              Save ${service.separate - service.price}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Date */}
              <div>
                <label className={labelClass}>Date</label>
                <DatePicker
                  selected={date}
                  onChange={(d) => d && setDate(d)}
                  minDate={new Date()}
                  dateFormat="EEEE, d MMMM yyyy"
                  className={fieldClass}
                />
              </div>

              {/* Time */}
              <div>
                <label className={labelClass}>Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {SLOTS.map((slot) => {
                    const disabled = slotDisabled(slot);
                    const selected = time === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        disabled={disabled}
                        onClick={() => setTime(slot.label)}
                        className={`border py-2.5 text-xs font-medium tracking-wider transition-all duration-300 ${
                          selected
                            ? "border-[#C6A45C] bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#E8D5A3] font-semibold text-[#0A0A0B]"
                            : disabled
                              ? "cursor-not-allowed border-[#F5F0E6]/10 text-[#F5F0E6]/25 line-through"
                              : "border-[#F5F0E6]/20 text-[#F5F0E6]/80 hover:border-[#C6A45C] hover:text-[#E8D5A3]"
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="mt-2 flex gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-1/3 border border-[#F5F0E6]/25 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-[#F5F0E6]/80 transition-colors hover:border-[#C6A45C] hover:text-[#E8D5A3]"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleBooking}
                  disabled={!canSubmit}
                  className="group relative w-2/3 overflow-hidden bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#0A0A0B] transition-shadow duration-500 hover:shadow-[0_0_30px_rgba(198,164,92,0.45)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
                >
                  <span className="relative z-10">
                    {status === "loading"
                      ? "Booking..."
                      : service
                        ? `Book · $${service.price}`
                        : "Book Appointment"}
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-[#F3E3B5] transition-transform duration-500 group-hover:translate-x-0 group-disabled:hidden" />
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <style>{fontStyles}</style>

      <button
        onClick={openModal}
        className={
          buttonClassName ||
          "bk-body group relative w-full overflow-hidden bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0A0A0B] transition-all duration-500 hover:shadow-[0_0_28px_rgba(198,164,92,0.55)]"
        }
      >
        <span className="relative z-10">{buttonLabel}</span>
        <span className="absolute inset-0 -translate-x-full bg-[#F3E3B5] transition-transform duration-500 group-hover:translate-x-0" />
      </button>

      {createPortal(
        <AnimatePresence>{showModal && modal}</AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default Booking;
