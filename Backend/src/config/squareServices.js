// const SQUARE_SERVICES = {
//   "skin-fade": {
//     variationId: "ALGKDEDJVCMFYWQGLHMZW2RC",
//     version: 1796098612110,
//     price: 50,
//     duration: 30,
//   },
//   "standard-cut": {
//     variationId: "F4ONABZBUD3JVCR3XQ63FA2F",
//     version: 1796098612110,
//     price: 45,
//     duration: 30,
//   },

//   "scissor-cut": {
//     variationId: "37DVAKOPJXAMCS2FAVNRB2HV",
//     version: 1796098791891,
//     price: 50,
//     duration: 30,
//   },

//   "buzz-cut": {
//     variationId: "JZO65AHBNEZSQQOQBQOKTB5R",
//     version: 1796098984188,
//     price: 30,
//     duration: 15,
//   },

//   "pensioner-cut": {
//     variationId: "VP2Y475K7GC3GTD25SBHBGB2",
//     version: 1796099013958,
//     price: 40,
//     duration: 30,
//   },

//   "kids-cut": {
//     variationId: "PNEYFBEAWN4GPFNUHPYHG7WU",
//     version: 1796099044698,
//     price: 40,
//     duration: 30,
//   },

//   "skin-fade-beard": {
//     variationId: "Y6DA2ZYI6UBRJTMO6ABSCQAG",
//     version: 1796099095811,
//     price: 70,
//     duration: 45,
//   },

//   "haircut-beard": {
//     variationId: "U5ALD5P74FZVYUIGOP5DDIRR",
//     version: 1796099121911,
//     price: 65,
//     duration: 45,
//   },

//   "buzz-beard": {
//     variationId: "EIBEFWWAHQBQUWS3S4IJEW2T",
//     version: 1796099153479,
//     price: 60,
//     duration: 30,
//   },

//   "beard-razor": {
//     variationId: "NTMAVPR2XDEUSPPUR2WEB7BE",
//     version: 1796099183714,
//     price: 35,
//     duration: 20,
//   },

//   "head-shave-razor": {
//     variationId: "KLZOW6EHKFDOUHSAAEWXYNNU",
//     version: 1796099218140,
//     price: 45,
//     duration: 30,
//   },

//   "face-shave-razor": {
//     variationId: "FCW4JUEIC4U46FNNLYVI52JK",
//     version: 1796099251033,
//     price: 45,
//     duration: 30,
//   },

//   "head-shave-foil": {
//     variationId: "LFEMVYWWI6KWFIV47FAVQNNZ",
//     version: 1796099293667,
//     price: 35,
//     duration: 20,
//   },

//   "face-shave-foil": {
//     variationId: "FWLEM3FMP7M6X7GGSNVMGIPR",
//     version: 1796099774543,
//     price: 25,
//     duration: 15,
//   },
// };

// module.exports = SQUARE_SERVICES;

// config/squareServices.js
//
// Maps each website service id to its Square service variation.
//
//  - variationId / version / price / duration: used as a FALLBACK only.
//    The live values are read from Square (see services/squareCatalog.js),
//    so editing a price in the Square Dashboard updates the website.
//  - name / category: how the service is displayed on the website.
//    (Display order = the order of the entries below.)
//  - listed: false   -> hidden from the website menu and booking form,
//                       but still used internally (e.g. combo savings).
//  - includes: [...] -> for combos: the services it bundles. The "separate
//                       price" and "You save" amounts are calculated from them.
//  - featured: true  -> highlighted as a "Combo Deal" on the services page.

const SQUARE_SERVICES = {
  // ------------------------------ Haircuts ------------------------------
  "skin-fade": {
    name: "Skin Fade / Zero / Taper / Burst Fade",
    category: "Haircuts",
    variationId: "ALGKDEDJVCMFYWQGLHMZW2RC",
    version: 1796098612110,
    price: 50,
    duration: 30,
  },
  "standard-cut": {
    name: "Standard Haircut",
    category: "Haircuts",
    listed: false, // not on the price list, but used to work out combo savings
    variationId: "F4ONABZBUD3JVCR3XQ63FA2F",
    version: 1796098612110,
    price: 45,
    duration: 30,
  },
  "scissor-cut": {
    name: "Scissor Cut / Long Hair",
    category: "Haircuts",
    variationId: "37DVAKOPJXAMCS2FAVNRB2HV",
    version: 1796098791891,
    price: 50,
    duration: 30,
  },
  "buzz-cut": {
    name: "Buzz Cut",
    category: "Haircuts",
    variationId: "JZO65AHBNEZSQQOQBQOKTB5R",
    version: 1796098984188,
    price: 30,
    duration: 15,
  },
  "pensioner-cut": {
    name: "Pensioner Cut",
    category: "Haircuts",
    variationId: "VP2Y475K7GC3GTD25SBHBGB2",
    version: 1796099013958,
    price: 40,
    duration: 30,
  },
  "kids-cut": {
    name: "Kids Cut, Under 5",
    category: "Haircuts",
    variationId: "PNEYFBEAWN4GPFNUHPYHG7WU",
    version: 1796099044698,
    price: 40,
    duration: 30,
  },

  // -------------------------- Haircut & Beard Trim --------------------------
  "skin-fade-beard": {
    name: "Skin Fade + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    includes: ["skin-fade", "beard-razor"],
    featured: true,
    variationId: "Y6DA2ZYI6UBRJTMO6ABSCQAG",
    version: 1796099095811,
    price: 70,
    duration: 45,
  },
  "haircut-beard": {
    name: "Haircut + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    includes: ["standard-cut", "beard-razor"],
    featured: true,
    variationId: "U5ALD5P74FZVYUIGOP5DDIRR",
    version: 1796099121911,
    price: 65,
    duration: 45,
  },
  "buzz-beard": {
    name: "Buzz Cut + Beard Trim & Line Up",
    category: "Haircut & Beard Trim",
    includes: ["buzz-cut", "beard-razor"],
    variationId: "EIBEFWWAHQBQUWS3S4IJEW2T",
    version: 1796099153479,
    price: 60,
    duration: 30,
  },

  // --------------------------- Beard Trim & Shave ---------------------------
  "beard-razor": {
    name: "Beard Trim & Line Up, by Razor",
    category: "Beard Trim & Shave",
    variationId: "NTMAVPR2XDEUSPPUR2WEB7BE",
    version: 1796099183714,
    price: 35,
    duration: 20,
  },
  "head-shave-razor": {
    name: "Head Shave, by Razor",
    category: "Beard Trim & Shave",
    variationId: "KLZOW6EHKFDOUHSAAEWXYNNU",
    version: 1796099218140,
    price: 45,
    duration: 30,
  },
  "face-shave-razor": {
    name: "Face Shave, by Razor",
    category: "Beard Trim & Shave",
    variationId: "FCW4JUEIC4U46FNNLYVI52JK",
    version: 1796099251033,
    price: 45,
    duration: 30,
  },
  "head-shave-foil": {
    name: "Head Shave, by Foil Shaver",
    category: "Beard Trim & Shave",
    variationId: "LFEMVYWWI6KWFIV47FAVQNNZ",
    version: 1796099293667,
    price: 35,
    duration: 20,
  },
  "face-shave-foil": {
    name: "Face Shave, by Foil Shaver",
    category: "Beard Trim & Shave",
    variationId: "FWLEM3FMP7M6X7GGSNVMGIPR",
    version: 1796099774543,
    price: 25,
    duration: 15,
  },
};

module.exports = SQUARE_SERVICES;
