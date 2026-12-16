import type { OrderDistrictOption, OrderZoneOption } from "@/types/order";

type Location = { district: string; area: string };

const DISTRICT_ALIASES: Record<string, string[]> = {
  Barisal: ["barishal"],
  Bogura: ["bogra"],
  Chattogram: ["chittagong"],
  Comilla: ["cumilla"],
  Jashore: ["jessore"],
};
const SADAR = /sadar|সদর/i;
const SUBURB_DISTRICTS = ["Gazipur", "Narayanganj"];
const SUBURB_AREAS = ["Savar", "Keraniganj", "Dhamrai", "Dohar", "Nawabganj"];

const normalize = (text: string) => text.normalize("NFC").toLowerCase().replace(/’/g, "'");

const lastIndex = (text: string, names: string[]) =>
  Math.max(
    ...names.map((name) => {
      const word = normalize(name);
      let index = text.lastIndexOf(word);
      while (index >= 0) {
        const before = text[index - 1] ?? " ";
        const after = text[index + word.length] ?? " ";
        const latin = /[a-z]/.test(word);
        if (!/[a-zঀ-ৣ]/.test(before) && !(latin && /[a-z]/.test(after))) return index;
        index = index ? text.lastIndexOf(word, index - 1) : -1;
      }
      return -1;
    })
  );

const findLast = <T extends { name: string; bnName: string }>(text: string, items: T[]) =>
  items
    .map((item) => ({ item, index: lastIndex(text, [item.name, item.bnName, ...(DISTRICT_ALIASES[item.name] ?? [])]) }))
    .filter((match) => match.index >= 0)
    .sort((a, b) => b.index - a.index || b.item.name.length - a.item.name.length)[0]?.item;

export function detectLocation(address: string, districts: OrderDistrictOption[]): Location {
  const text = normalize(address);
  const district = findLast(text, districts);

  if (district) {
    const area = findLast(text, district.areas) ?? (SADAR.test(text) ? district.areas.find((item) => item.name === `${district.name} Sadar`) : undefined);
    return { district: district.name, area: area?.name ?? "" };
  }

  const matches = districts.flatMap((item) => {
    const area = findLast(text, item.areas);
    return area ? [{ district: item.name, area: area.name }] : [];
  });

  return matches.length === 1 ? matches[0] : { district: "", area: "" };
}

export function suggestZone({ district, area }: Location, zones: OrderZoneOption[]) {
  if (!district) return "";

  const active = zones.filter((zone) => zone.isActive);
  const named = (pattern: RegExp) => active.find((zone) => pattern.test(zone.name))?.id;
  const outside = named(/outside/i) ?? "";

  if (SUBURB_DISTRICTS.includes(district) || SUBURB_AREAS.includes(area)) return named(/sub/i) ?? outside;
  return district === "Dhaka" ? (named(/inside/i) ?? "") : outside;
}
