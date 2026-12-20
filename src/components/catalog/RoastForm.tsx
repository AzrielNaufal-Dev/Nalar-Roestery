import { Search } from "lucide-react";

type RoastFormProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function RoastForm({ value, onChange }: RoastFormProps) {
  return (
    <form className="w-full md:w-120" onSubmit={(event) => event.preventDefault()}>
      <div className="relative w-full">
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Cari kopi kesukaanmu"
          className="w-full border border-sand-border p-2 pl-10 pr-10 rounded-xl bg-surface focus:outline-2 focus:outline-caramel"
        />
        <button
          type="submit"
          className="absolute top-0 left-0 cursor-pointer p-1 h-10.5 rounded-l-xl"
          aria-label="Cari kopi"
        >
          <Search className="text-taupe" />
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-taupe hover:text-espresso"
          >
            Bersihkan
          </button>
        )}
      </div>
    </form>
  );
}
