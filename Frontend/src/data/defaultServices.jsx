// src/data/defaultServices.js
//
// Built-in copy of the price list. The website shows this INSTANTLY, then
// replaces it with the live prices from the backend (Square) a moment later.
//
// The ids must match config/squareServices.js on the backend.
// Keep the prices roughly up to date (they only matter for the first
// moment before the live prices arrive).

export const DEFAULT_CATEGORIES = [
  "Haircuts",
  "Haircut & Beard Trim",
  "Beard Trim & Shave",
];

export const DEFAULT_SERVICES = [
  // ------------------------------ Haircuts ------------------------------
  {
    id: "skin-fade",
    name: "Skin Fade / Zero / Taper / Burst Fade",
    category: "Haircuts",
    price: 50,
    separate: null,
    duration: 30,
    featured: false,
  },
  {
    id: "scissor-cut",
    name: "Scissor Cut / Long Hair",
    category: "Haircuts",
    price: 50,
    separate: null,
    duration: 30,
    featured: false,
  },
  {
    id: "buzz-cut",
    name: "Buzz Cut",
    category: "Haircuts",
    price: 30,
    separate: null,
    duration: 15,
    featured: false,
  },
  {
    id: "pensioner-cut",
    name: "Pensioner Cut",
    category: "Haircuts",
    price: 40,
    separate: null,
    duration: 30,
    featured: false,
  },
  {
    id: "kids-cut",
    name: "Kids Cut, Under 5",
    category: "Haircuts",
    price: 40,
    separate: null,
    duration: 30,
    featured: false,
  },

  // -------------------------- Haircut & Beard Trim --------------------------
  {
    id: "skin-fade-beard",
    name: "Skin Fade + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    price: 70,
    separate: 85,
    duration: 45,
    featured: true,
  },
  {
    id: "haircut-beard",
    name: "Haircut + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    price: 65,
    separate: 80,
    duration: 45,
    featured: true,
  },
  {
    id: "buzz-beard",
    name: "Buzz Cut + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    price: 60,
    separate: 65,
    duration: 30,
    featured: false,
  },

  // --------------------------- Beard Trim & Shave ---------------------------
  {
    id: "beard-razor",
    name: "Beard Trim & Line Up, by Razor",
    category: "Beard Trim & Shave",
    price: 35,
    separate: null,
    duration: 20,
    featured: false,
  },
  {
    id: "head-shave-razor",
    name: "Head Shave, by Razor",
    category: "Beard Trim & Shave",
    price: 45,
    separate: null,
    duration: 30,
    featured: false,
  },
  {
    id: "face-shave-razor",
    name: "Face Shave, by Razor",
    category: "Beard Trim & Shave",
    price: 45,
    separate: null,
    duration: 30,
    featured: false,
  },
  {
    id: "head-shave-foil",
    name: "Head Shave, by Foil Shaver",
    category: "Beard Trim & Shave",
    price: 35,
    separate: null,
    duration: 20,
    featured: false,
  },
  {
    id: "face-shave-foil",
    name: "Face Shave, by Foil Shaver",
    category: "Beard Trim & Shave",
    price: 25,
    separate: null,
    duration: 15,
    featured: false,
  },
];
