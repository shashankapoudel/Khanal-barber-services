// services/squareCatalog.js
//
// Reads live service prices / durations / versions from Square's Catalog
// API, caches them, and falls back to config/squareServices.js if Square
// can't be reached.
//
// Needs the Square access token to have the ITEMS_READ permission.
// Optional env var:  SERVICES_CACHE_SECONDS (default 300 = 5 minutes)

const squareRequest = require("../utils/squareApi");
const SERVICES = require("../config/squareServices");

const CACHE_MS = (Number(process.env.SERVICES_CACHE_SECONDS) || 300) * 1000;

let cache = { at: 0, data: null };
let inflight = null;

// Square money is in the smallest currency unit (cents for AUD)
function moneyToDollars(money) {
  const amount = Number(money?.amount);
  return Number.isFinite(amount) ? amount / 100 : null;
}

// Square durations are in milliseconds
function msToMinutes(ms) {
  const value = Number(ms);
  return Number.isFinite(value) && value > 0 ? Math.round(value / 60000) : null;
}

async function fetchFromSquare() {
  const ids = [
    ...new Set(Object.values(SERVICES).map((service) => service.variationId)),
  ];

  const result = await squareRequest("/v2/catalog/batch-retrieve", "POST", {
    object_ids: ids,
    include_related_objects: false,
  });

  const live = new Map();
  for (const object of result.objects || []) {
    live.set(object.id, object);
  }

  // 1. Merge live Square values over the config fallback
  const merged = Object.entries(SERVICES).map(([id, config]) => {
    const object = live.get(config.variationId);
    const data = object?.item_variation_data;

    const unavailable =
      object && (object.is_deleted || data?.available_for_booking === false);

    return {
      id,
      name: config.name,
      category: config.category,
      listed: config.listed !== false && !unavailable,
      featured: Boolean(config.featured),
      includes: config.includes || [],
      variationId: config.variationId,
      version: object?.version ?? config.version,
      price: moneyToDollars(data?.price_money) ?? config.price,
      duration: msToMinutes(data?.service_duration) ?? config.duration,
      source: object ? "square" : "fallback",
    };
  });

  // 2. Work out the "separate" price for combos from their parts
  const byId = Object.fromEntries(
    merged.map((service) => [service.id, service]),
  );

  return merged.map((service) => {
    let separate = null;

    if (service.includes.length > 0) {
      const parts = service.includes.map((partId) => byId[partId]?.price);
      if (parts.every((price) => Number.isFinite(price))) {
        const total = parts.reduce((sum, price) => sum + price, 0);
        if (total > service.price) separate = total;
      }
    }

    return { ...service, separate };
  });
}

// Fresh-ish list of all services (internal, includes variationId/version)
async function getLiveServices({ fresh = false } = {}) {
  const now = Date.now();

  if (!fresh && cache.data && now - cache.at < CACHE_MS) {
    return cache.data;
  }

  if (!inflight) {
    inflight = fetchFromSquare()
      .then((data) => {
        cache = { at: Date.now(), data };
        return data;
      })
      .finally(() => {
        inflight = null;
      });
  }

  try {
    return await inflight;
  } catch (error) {
    console.error("Square catalog fetch failed:", error.message || error);

    // Use the last good copy, or the hard-coded config as a last resort
    if (cache.data) return cache.data;

    return Object.entries(SERVICES).map(([id, config]) => ({
      id,
      name: config.name,
      category: config.category,
      listed: config.listed !== false,
      featured: Boolean(config.featured),
      includes: config.includes || [],
      variationId: config.variationId,
      version: config.version,
      price: config.price,
      duration: config.duration,
      separate: null,
      source: "fallback",
    }));
  }
}

async function getLiveService(serviceId, options) {
  const services = await getLiveServices(options);
  return services.find((service) => service.id === serviceId) || null;
}

// What the website needs (no Square IDs, no unlisted services)
async function getPublicServices() {
  const services = (await getLiveServices()).filter(
    (service) => service.listed,
  );

  const categories = [...new Set(services.map((service) => service.category))];

  return {
    categories,
    services: services.map((service) => ({
      id: service.id,
      name: service.name,
      category: service.category,
      price: service.price,
      separate: service.separate,
      duration: service.duration,
      featured: service.featured,
    })),
  };
}

module.exports = { getLiveServices, getLiveService, getPublicServices };
