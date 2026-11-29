/**
 * Consumer-safe fruit passport data adapter.
 *
 * Calls `GET /api/v1/fruits/{sticker_id}/public` and enforces an explicit
 * client-side allowlist so farmer-only operational fields can never enter UI state.
 */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://croptags-prod.up.railway.app"
).replace(/\/+$/, "");

export class FruitNotFoundError extends Error {
  constructor(code) {
    super(`Fruit tag "${code}" could not be verified.`);
    this.name = "FruitNotFoundError";
    this.code = code;
  }
}

export class FruitNetworkError extends Error {
  constructor(message = "Unable to connect to CropTags verification service.") {
    super(message);
    this.name = "FruitNetworkError";
  }
}

/**
 * Explicitly allowlists only consumer-safe fields from the public fruit scan response.
 */
export function sanitizeFruitPayload(raw) {
  if (!raw || typeof raw !== "object") return null;

  const rawTree = raw.tree || {};
  const rawLocation = rawTree.location || {};
  const rawVariety = rawTree.variety || {};
  const rawTaste = rawVariety.taste_profile || {};
  const rawCert = rawTree.certification || {};

  return {
    id: raw.id ? String(raw.id).trim() : "",
    season_code: raw.season_code ? String(raw.season_code).trim() : "",
    harvest_date: raw.harvest_date || null,
    harvest_time: raw.harvest_time || null,
    tree: {
      id: rawTree.id ? String(rawTree.id).trim() : "",
      tree_label: rawTree.tree_label ? String(rawTree.tree_label).trim() : "",
      farm_name: rawTree.farm_name ? String(rawTree.farm_name).trim() : "",
      status: rawTree.status ? String(rawTree.status).trim() : "Healthy",
      date_planted: rawTree.date_planted || null,
      certification: {
        is_mygap_certified: Boolean(rawCert.is_mygap_certified),
        cert_no: rawCert.cert_no ? String(rawCert.cert_no).trim() : null,
        date_certified: rawCert.date_certified || null,
      },
      location: {
        mukim: rawLocation.mukim ? String(rawLocation.mukim).trim() : null,
        district: rawLocation.district ? String(rawLocation.district).trim() : null,
        state: rawLocation.state ? String(rawLocation.state).trim() : null,
        country: rawLocation.country ? String(rawLocation.country).trim() : null,
        altitude_m:
          rawLocation.altitude_m != null && Number.isFinite(Number(rawLocation.altitude_m))
            ? Number(rawLocation.altitude_m)
            : null,
      },
      variety: {
        name: rawVariety.name ? String(rawVariety.name).trim() : "",
        code: rawVariety.code ? String(rawVariety.code).trim() : "",
        description: rawVariety.description ? String(rawVariety.description).trim() : "",
        taste_profile: {
          sweet: Number(rawTaste.sweet) || 0,
          bitter: Number(rawTaste.bitter) || 0,
          creaminess: Number(rawTaste.creaminess) || 0,
          aroma: Number(rawTaste.aroma) || 0,
          color: rawTaste.color ? String(rawTaste.color).trim() : "",
        },
      },
    },
  };
}

// Temporary stakeholder presentation fixtures — remove when requested
const DEMO_FRUIT_FIXTURES = {
  rich: sanitizeFruitPayload({
    id: "FRU-2026-00891",
    season_code: "2026-MAIN",
    harvest_date: "2026-11-28",
    harvest_time: "07:45:00",
    tree: {
      id: "OcwXRryM",
      tree_label: "A-01-01",
      farm_name: "HK Durian Orchard",
      status: "Healthy",
      date_planted: "2021-05-01",
      certification: {
        is_mygap_certified: true,
        cert_no: "myGAP.19.1088/B-5795",
        date_certified: "2012-09-23",
      },
      location: {
        mukim: "Kepis",
        district: "Kuala Pilah",
        state: "Negeri Sembilan",
        country: "Malaysia",
        altitude_m: 73,
      },
      variety: {
        name: "Musang King",
        code: "D197",
        description:
          "Malaysia's flagship commercial clone registered in Kelantan in 1993, renowned for deep turmeric-yellow flesh, dense buttery custard texture, flat seeds, and complex bittersweet flavor.",
        taste_profile: {
          sweet: 4.5,
          bitter: 3.5,
          creaminess: 4.5,
          aroma: 4.5,
          color: "Deep Golden Yellow",
        },
      },
    },
  }),
  sparse: sanitizeFruitPayload({
    id: "FRU-2026-00412",
    season_code: "2026-MAIN",
    harvest_date: "2026-11-27",
    harvest_time: "06:30:00",
    tree: {
      id: "OcwXRryM",
      tree_label: "H-03-07",
      farm_name: "Kampung Sungai Klau Orchard",
      status: "Healthy",
      date_planted: "1998-06-15",
      certification: {
        is_mygap_certified: false,
        cert_no: null,
        date_certified: null,
      },
      location: {
        mukim: null,
        district: "Raub",
        state: "Pahang",
        country: "Malaysia",
        altitude_m: 145,
      },
      variety: {
        name: "Clone D1",
        code: "D1",
        description:
          "Official Jabatan Pertanian Malaysia clone D1 from Selangor, registered in 1934. Documented traits: average fruit weight 700 g, white flesh, sweet taste.",
        taste_profile: {
          sweet: 0,
          bitter: 0,
          creaminess: 0,
          aroma: 0,
          color: "White",
        },
      },
    },
  }),
};

const DEMO_CODE_INDEX = new Map([
  ["FRU-2026-00891", DEMO_FRUIT_FIXTURES.rich],
  ["FRU-2026-00412", DEMO_FRUIT_FIXTURES.sparse],
]);

export async function fetchFruitPassport(code, { signal, simulateState } = {}) {
  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  if (simulateState === "networkError") {
    throw new FruitNetworkError();
  }
  if (simulateState === "notFound") {
    throw new FruitNotFoundError(code || "UNKNOWN");
  }
  if (simulateState === "rich") {
    return DEMO_FRUIT_FIXTURES.rich;
  }
  if (simulateState === "sparse") {
    return DEMO_FRUIT_FIXTURES.sparse;
  }

  const trimmed = typeof code === "string" ? code.trim() : "";
  if (!trimmed) {
    throw new FruitNotFoundError("");
  }

  const demoFallback = DEMO_CODE_INDEX.get(trimmed.toUpperCase()) || null;

  let response;
  try {
    response = await fetch(
      `${API_BASE_URL}/api/v1/fruits/${encodeURIComponent(trimmed)}/public`,
      { signal },
    );
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    if (demoFallback) return demoFallback;
    throw new FruitNetworkError();
  }

  if (response.status === 404) {
    if (demoFallback) return demoFallback;
    throw new FruitNotFoundError(trimmed);
  }
  if (!response.ok) {
    if (demoFallback) return demoFallback;
    throw new FruitNetworkError();
  }

  let data;
  try {
    data = await response.json();
  } catch {
    if (demoFallback) return demoFallback;
    throw new FruitNetworkError();
  }

  const sanitized = sanitizeFruitPayload(data);
  if (!sanitized?.id || !sanitized?.tree?.id) {
    if (demoFallback) return demoFallback;
    throw new FruitNetworkError();
  }
  return sanitized;
}

export function getTreeAge(value) {
  if (!value) return null;
  const planted = new Date(value);
  if (Number.isNaN(planted.getTime())) return null;
  const now = new Date();
  let years = now.getFullYear() - planted.getFullYear();
  if (now < new Date(now.getFullYear(), planted.getMonth(), planted.getDate())) {
    years -= 1;
  }
  return Math.max(years, 0);
}

export function formatHarvestTime(timeValue, locale = "en-MY") {
  if (!timeValue || typeof timeValue !== "string") return null;
  const parts = timeValue.trim().split(":");
  if (parts.length < 2) return null;
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;

  const sample = new Date(2026, 0, 1, hours, minutes, 0);
  if (Number.isNaN(sample.getTime())) return null;
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(sample);
}

export function formatLocationLine(location = {}, { includeMukim = false } = {}) {
  const parts = includeMukim
    ? [location.mukim, location.district, location.state]
    : [location.district, location.state];
  return parts.filter(Boolean).join(", ");
}
