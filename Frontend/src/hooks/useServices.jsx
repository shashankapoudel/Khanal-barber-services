// // hooks/useServices.js
// //
// // Loads the service list (with live prices from Square) from your backend.
// // The result is cached for the page session, so Services, ServicePage and
// // Booking share one request.

// import { useEffect, useState } from "react";
// import BASE_URL from "../Config/api";

// let cached = null;
// let pending = null;

// const loadServices = () => {
//   if (cached) return Promise.resolve(cached);

//   if (!pending) {
//     pending = fetch(`${BASE_URL}/booking/services`)
//       .then(async (res) => {
//         const data = await res.json().catch(() => ({}));

//         if (!res.ok || !data.success) {
//           throw new Error(data.message || "Could not load services.");
//         }

//         cached = {
//           services: data.services || [],
//           categories: data.categories || [],
//         };
//         return cached;
//       })
//       .finally(() => {
//         pending = null;
//       });
//   }

//   return pending;
// };

// const useServices = () => {
//   const [state, setState] = useState({
//     services: cached?.services || [],
//     categories: cached?.categories || [],
//     loading: !cached,
//     error: "",
//   });

//   useEffect(() => {
//     if (cached) return;

//     let alive = true;

//     loadServices()
//       .then((data) => {
//         if (alive) setState({ ...data, loading: false, error: "" });
//       })
//       .catch((err) => {
//         if (alive) {
//           setState((prev) => ({
//             ...prev,
//             loading: false,
//             error: err.message || "Could not load services.",
//           }));
//         }
//       });

//     return () => {
//       alive = false;
//     };
//   }, []);

//   return state;
// };

// export default useServices;

// src/hooks/useServices.js
//
// Shows services INSTANTLY, then quietly swaps in the live prices from the
// backend (Square):
//
//   1. First visit:   built-in list (data/defaultServices.js)
//   2. Later visits:  the last live prices saved in the browser
//   3. A moment later: live prices from the backend replace either of them
//
// Pages never wait on the server, and never show a loading skeleton.

import { useEffect, useState } from "react";
import BASE_URL from "../Config/api";
import { DEFAULT_SERVICES, DEFAULT_CATEGORIES } from "../data/defaultServices";

const STORAGE_KEY = "lsbs-services-v1";

// ---------------------------------------------------------------
// Starting point: saved live prices if we have them, else the defaults
// ---------------------------------------------------------------

const readSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (
      saved &&
      Array.isArray(saved.services) &&
      saved.services.length > 0 &&
      Array.isArray(saved.categories)
    ) {
      return { services: saved.services, categories: saved.categories };
    }
  } catch {
    /* ignore corrupt or unavailable storage */
  }
  return null;
};

const saved = readSaved();

let state = {
  services: saved?.services || DEFAULT_SERVICES,
  categories: saved?.categories || DEFAULT_CATEGORIES,
  isLive: false,
};

const listeners = new Set();

const setState = (next) => {
  state = next;
  listeners.forEach((listener) => listener(state));
};

// ---------------------------------------------------------------
// Background refresh from the backend (runs once per page load)
// ---------------------------------------------------------------

let pending = null;
let fetched = false;

export const refreshServices = () => {
  if (fetched) return Promise.resolve(state);
  if (pending) return pending;

  pending = fetch(`${BASE_URL}/booking/services`)
    .then(async (res) => {
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success || !Array.isArray(data.services)) {
        throw new Error(data.message || "Could not load services.");
      }

      fetched = true;

      setState({
        services: data.services,
        categories: data.categories || [],
        isLive: true,
      });

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            services: data.services,
            categories: data.categories || [],
          }),
        );
      } catch {
        /* storage full or blocked, not a problem */
      }

      return state;
    })
    .catch((err) => {
      // Keep showing what we already have. We'll retry next time.
      console.warn("Using saved service prices:", err.message);
      return state;
    })
    .finally(() => {
      pending = null;
    });

  return pending;
};

// Call this once at app start (main.jsx) so the request begins before
// any page has even rendered.
export const prefetchServices = refreshServices;

// ---------------------------------------------------------------
// The hook
// ---------------------------------------------------------------

const useServices = () => {
  const [snapshot, setSnapshot] = useState(state);

  useEffect(() => {
    listeners.add(setSnapshot);
    setSnapshot(state); // in case it changed before this effect ran
    refreshServices();

    return () => {
      listeners.delete(setSnapshot);
    };
  }, []);

  return {
    services: snapshot.services,
    categories: snapshot.categories,
    isLive: snapshot.isLive,
    // kept so existing components keep working: there is always
    // something to show, so these never block the page
    loading: false,
    error: "",
  };
};

export default useServices;
