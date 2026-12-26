import geo from "@/iran-geo.json";

const byName = (a: string, b: string) => a.localeCompare(b, "fa");

/** Provinces and their cities from `iran-geo.json`, bundled with the page and sorted once. */
const citiesByProvince = new Map(
  [...geo]
    .sort((a, b) => byName(a.province, b.province))
    .map(({ province, cities }) => [province, [...new Set(cities)].sort(byName)]),
);

export const provinces = [...citiesByProvince.keys()];

export function citiesOf(province: string): string[] {
  return citiesByProvince.get(province) ?? [];
}
