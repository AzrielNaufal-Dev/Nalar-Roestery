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

      <div className="flex max-w-full flex-nowrap gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
        {roastLevels.map((level) => (
          <motion.button
            key={level.value}
            type="button"
            onClick={() => onSelectRoast(level.value)}
            whileTap={{ scale: 0.96 }}
            className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium border md:py-1 ${
              activeRoast === level.value
                ? "border-espresso text-surface"
                : "border-sand-border bg-surface text-ink hover:border-coffee hover:bg-sand"
            }`}
          >
            {activeRoast === level.value && (
              <motion.span
                layoutId="active-roast-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-espresso"
              />
            )}
            <span className="relative z-10">{level.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
import { motion } from "framer-motion";

