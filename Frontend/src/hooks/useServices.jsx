// hooks/useServices.js
//
// Loads the service list (with live prices from Square) from your backend.
// The result is cached for the page session, so Services, ServicePage and
// Booking share one request.

import { useEffect, useState } from "react";
import BASE_URL from "../Config/api";

let cached = null;
let pending = null;

const loadServices = () => {
  if (cached) return Promise.resolve(cached);

  if (!pending) {
    pending = fetch(`${BASE_URL}/booking/services`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Could not load services.");
        }

        cached = {
          services: data.services || [],
          categories: data.categories || [],
        };
        return cached;
      })
      .finally(() => {
        pending = null;
      });
  }

  return pending;
};

const useServices = () => {
  const [state, setState] = useState({
    services: cached?.services || [],
    categories: cached?.categories || [],
    loading: !cached,
    error: "",
  });

  useEffect(() => {
    if (cached) return;

    let alive = true;

    loadServices()
      .then((data) => {
        if (alive) setState({ ...data, loading: false, error: "" });
      })
      .catch((err) => {
        if (alive) {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: err.message || "Could not load services.",
          }));
        }
      });

    return () => {
      alive = false;
    };
  }, []);

  return state;
};

export default useServices;
