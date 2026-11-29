import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { createPortal } from "react-dom";
import "react-datepicker/dist/react-datepicker.css";
import BASE_URL from "../Config/api";

const Booking = ({ serviceName }) => {
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const slots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
  ];

  const handleBooking = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/booking/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, serviceName, date, time }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Booking failed");
      }
      alert("Booking created successfully");
      const message = `
Hello, I would like to book an appointment.

Service: ${serviceName}
Name: ${name}
Date: ${date.toDateString()}
Time: ${time}
    `;
      const whatsappNumber = "9779812345678";

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      window.open(url, "_blank");
      setShowModal(false);
      setName("");
      setEmail("");
      setTime("");
      setDate(new Date());
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={() => setShowModal(false)}
    >
      <div
        className="bg-[#2A2F31] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-[#C6A45C]/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1B1F21] p-5 text-center border-b border-[#C6A45C]/20">
          <h2 className="text-white text-2xl font-bold font-orbitron">
            Book Appointment
          </h2>
          <p className="text-[#C6A45C] text-sm mt-1">{serviceName}</p>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
          />

          <DatePicker
            selected={date}
            onChange={(d) => setDate(d)}
            minDate={new Date()}
            className="w-full bg-[#1B1F21] text-white p-4 rounded-xl outline-none border border-transparent focus:border-[#C6A45C]"
          />

          <div>
            <p className="text-gray-300 text-sm mb-2">Select Time</p>

            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTime(slot)}
                  className={`p-2 rounded-lg border text-sm ${
                    time === slot
                      ? "bg-[#C6A45C] text-black"
                      : "border-gray-500 text-white"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setShowModal(false)}
              className="w-full border border-gray-500 text-white py-3 rounded-xl hover:bg-gray-700"
            >
              Cancel
            </button>

            <button
              onClick={handleBooking}
              disabled={!name || !time}
              className="w-full bg-[#C6A45C] text-black font-bold py-3 rounded-xl disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-[#8A6D2F] via-[#C6A45C] to-[#8A6D2F] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0A0A0B] transition-all duration-500 hover:shadow-[0_0_28px_rgba(198,164,92,0.55)] sm:block"
      >
        <span className="relative z-10">Book Now</span>
        <span className="absolute inset-0 -translate-x-full bg-[#F3E3B5] transition-transform duration-500 group-hover:translate-x-0" />
      </button>

      {showModal && createPortal(modal, document.body)}
    </>
  );
};

export default Booking;
