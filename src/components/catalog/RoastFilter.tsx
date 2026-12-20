type RoastLabel = {
  label: string;
  value: string;
};

const roastLevels: RoastLabel[] = [
  { label: "Semua Kopi", value: "Semua Kopi" },
  { label: "Light Roast", value: "Light Roast" },
  { label: "Medium Roast", value: "Medium Roast" },
  { label: "Dark Roast", value: "Dark Roast" },
];

type RoastFilterProps = {
  activeRoast: string;
  onSelectRoast: (roast: string) => void;
};

export default function RoastFilter({
  activeRoast,
  onSelectRoast,
}: RoastFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter Roast Level"
      className="flex flex-col gap-2"
    >
      <span className="text-sm font-semibold text-ink">Roast Level</span>

      <div className="flex flex-wrap gap-2">
        {roastLevels.map((level) => (
          <button
            key={level.value}
            type="button"
            onClick={() => onSelectRoast(level.value)}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
              activeRoast === level.value
                ? "border-espresso bg-espresso text-surface"
                : "border-sand-border bg-surface text-ink hover:border-coffee hover:bg-sand"
            }`}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
}
