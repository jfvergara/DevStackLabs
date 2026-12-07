/**
 * Best guess of the visitor's App Store country, from the browser only
 * (no network calls). Time zone first, since it reflects where the device
 * is; the region in the preferred languages (e.g. "es-CO") only when the
 * time zone says nothing. Returns null when unsure.
 */
const zonesByCountry: Record<string, string[]> = {
  mx: ["Mexico_City", "Cancun", "Merida", "Monterrey", "Matamoros", "Chihuahua", "Ciudad_Juarez", "Ojinaga", "Mazatlan", "Bahia_Banderas", "Hermosillo", "Tijuana"],
  us: ["New_York", "Chicago", "Denver", "Phoenix", "Los_Angeles", "Anchorage", "Detroit", "Boise", "Juneau", "Sitka", "Nome", "Yakutat", "Metlakatla", "Menominee", "Adak", "Honolulu", "Indianapolis", "Louisville", "Knox_IN", "Fort_Wayne"],
  ca: ["Toronto", "Vancouver", "Edmonton", "Winnipeg", "Halifax", "St_Johns", "Regina", "Moncton", "Whitehorse", "Yellowknife", "Iqaluit", "Glace_Bay", "Goose_Bay", "Swift_Current", "Dawson_Creek", "Fort_Nelson", "Creston", "Dawson", "Cambridge_Bay", "Inuvik", "Rankin_Inlet", "Resolute", "Atikokan", "Blanc-Sablon"],
  co: ["Bogota"],
  cl: ["Santiago", "Punta_Arenas", "Easter"],
  pe: ["Lima"],
  ar: ["Buenos_Aires", "Cordoba", "Salta", "Jujuy", "Tucuman", "Catamarca", "La_Rioja", "San_Juan", "Mendoza", "San_Luis", "Rio_Gallegos", "Ushuaia"],
  br: ["Sao_Paulo", "Fortaleza", "Recife", "Bahia", "Belem", "Manaus", "Cuiaba", "Campo_Grande", "Porto_Velho", "Boa_Vista", "Rio_Branco", "Maceio", "Araguaina", "Santarem", "Noronha", "Eirunepe"],
  ec: ["Guayaquil", "Galapagos"],
  gt: ["Guatemala"],
  cr: ["Costa_Rica"],
  pa: ["Panama"],
  do: ["Santo_Domingo"],
  uy: ["Montevideo"],
  bo: ["La_Paz"],
  py: ["Asuncion"],
  sv: ["El_Salvador"],
  hn: ["Tegucigalpa"],
  ni: ["Managua"],
  ve: ["Caracas"],
  es: ["Madrid", "Canary", "Ceuta"],
  pt: ["Lisbon", "Madeira", "Azores"],
  gb: ["London"],
  ie: ["Dublin"],
  de: ["Berlin", "Busingen"],
  at: ["Vienna"],
  fr: ["Paris"],
  it: ["Rome"],
  nl: ["Amsterdam"],
  be: ["Brussels"],
  ch: ["Zurich"],
};

const countryByZoneCity = new Map(
  Object.entries(zonesByCountry).flatMap(([country, cities]) =>
    cities.map((city) => [city, country] as const),
  ),
);

export function detectCountry(): string | null {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    // US zones such as America/Indiana/Indianapolis or America/Kentucky/...
    if (/^America\/(Indiana|Kentucky|North_Dakota)\//.test(zone)) return "us";
    const city = zone.split("/").pop() ?? "";
    const fromZone = countryByZoneCity.get(city);
    if (fromZone) return fromZone;
    // A known zone outside our list means another country: don't guess.
    if (zone && zone !== "UTC" && !zone.startsWith("Etc/")) return null;
  } catch {
    // Fall through to languages.
  }

  for (const language of navigator.languages ?? [navigator.language]) {
    const region = language.split("-")[1];
    if (region && /^[a-z]{2}$/i.test(region)) return region.toLowerCase();
  }
  return null;
}
