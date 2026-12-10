export const CAKE_VARIANT_KEYWORDS = {
  bento: ["bento"],
  boucake: ["boucake", "buket"],
  cupcake: ["cupcake"],
  midi_large: ["midi", "large"],
  whole: ["whole"],
  tier: ["mini 10 + 7", "15 + 10", "18 + 12", "20 + 14"],
  custom: ["custom"],
  dessert_cake: ["jar cake", "cheese cake"],
  pcs: ["isi 8 pcs", "isi 20 pcs"],
};

const LABEL_TO_KEY = {
  "bento cake": "bento",
  boucake: "boucake",
  cupcake: "cupcake",
  "midi & large": "midi_large",
  "whole cake": "whole",
  "2-tier / tingkat": "tier",
  "custom cake": "custom",
  "jar & cheese cake": "dessert_cake",
  "snack / isi pcs": "pcs",
};

export function matchesCakeTypeFilter(cakeTypeText, selectedFilter) {
  const raw =
    typeof selectedFilter === "object"
      ? selectedFilter?.value || selectedFilter?.label
      : selectedFilter;

  if (!raw) return true;
  const normalized = String(raw).trim().toLowerCase();

  if (normalized === "all" || normalized.includes("semua")) {
    return true;
  }

  const target = String(cakeTypeText || "").toLowerCase();
  const key = CAKE_VARIANT_KEYWORDS[normalized]
    ? normalized
    : LABEL_TO_KEY[normalized];

  if (key && CAKE_VARIANT_KEYWORDS[key]) {
    return CAKE_VARIANT_KEYWORDS[key].some((kw) => target.includes(kw));
  }

  return target.includes(normalized);
}
