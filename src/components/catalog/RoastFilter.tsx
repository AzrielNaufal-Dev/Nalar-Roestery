type RoastLabel = {
  label: string;
  value: string;
};

const roastLevels: RoastLabel[] = [
  { label: "Semua Kopi", value: "all" },
  { label: "Light Roast", value: "light" },
  { label: "Medium Roast", value: "medium" },
  { label: "Dark Roast", value: "dark" },
];

export default function RoastFilter() {
  return (
    <div
      role="group"
      aria-label="Filter Roast Level"
      className="flex flex-wrap flex-col items-cen  ter gap-2"
    >
      <span className="text-sm font-semibold text-stone-700">Roast Level</span>

      <div className="flex gap-2">
        {roastLevels.map((level) => (
          <button
            key={level.value}
            type="button"
            className={`rounded-full bg-taupe-200 px-3 py-1 text-xs font-medium border transition-colors cursor-pointer hover:bg-ink hover:text-surface`}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
}
