import { Search } from "lucide-react";

export default function RoastForm() {
  return (
    <form className="rounded-l-xl">
      <div className="relative w-120">
        <input
          type="text"
          placeholder="Cari kopi kesukaan mu"
          className=" border border-sand-border w-full p-2 pl-10 rounded-xl bg-surface focus:outline-2 focus:outline-caramel"
        />
        <button
          type="submit"
          className="absolute top-0 left-0 cursor-pointer p-1 h-10.5 rounded-l-xl"
        >
          <Search className="text-taupe" />
        </button>
      </div>
    </form>
  );
}
