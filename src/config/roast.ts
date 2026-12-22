export const ROAST_VALUES = {
  light: "Light Roast",
  medium: "Medium Roast",
  mediumDark: "Medium-Dark",
  dark: "Dark Roast",
  all: "Semua Kopi",
} as const;

export const ROAST_FILTER_OPTIONS = [
  { label: ROAST_VALUES.all, value: ROAST_VALUES.all },
  { label: ROAST_VALUES.light, value: ROAST_VALUES.light },
  { label: ROAST_VALUES.medium, value: ROAST_VALUES.medium },
  { label: ROAST_VALUES.dark, value: ROAST_VALUES.dark },
] as const;

export function mapRoastToFilter(roast: string): string {
  return roast === ROAST_VALUES.mediumDark ? ROAST_VALUES.dark : roast;
}
