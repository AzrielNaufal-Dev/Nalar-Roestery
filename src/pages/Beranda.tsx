import banner from "../assets/img/banner.jpeg";
import RoastForm from "../components/catalog/RoastForm";
import RoastFilter from "../components/catalog/RoastFilter";
import ProductCard from "../components/catalog/ProductCard";
import coffees from "../data/coffees.json";
import { useState } from "react";

export default function Beranda() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoast, setSelectedRoast] = useState("Semua Kopi");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchedProducts = normalizedQuery
    ? coffees.filter((item) =>
        [item.name, item.origin, ...item.tasting]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : [...coffees];

  const rankedProducts =
    selectedRoast === "Semua Kopi"
      ? searchedProducts
      : [...searchedProducts]
          .map((item, index) => ({
            item,
            index,
            matches: item.roast === selectedRoast,
          }))
          .sort((a, b) => {
            if (a.matches === b.matches) return a.index - b.index;
            return a.matches ? -1 : 1;
          })
          .map(({ item }) => item);

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative w-full h-55 shrink-0">
        {/* 1. Gambar background */}
        <img
          src={banner}
          alt="Nalar Roastery"
          className="w-full h-full object-cover object-right"
        />

        {/* 2. Gradient kiri (solid) ke kanan (transparan) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#5c2d16_0%,#5c2d16_48%,rgba(92,45,22,0.75)_70%,rgba(92,45,22,0)_100%)]" />

        {/* 3. Teks di atas gradient */}
        <div className="absolute inset-0 z-10 h-full flex flex-col justify-center px-8 md:px-12 text-white">
          <h2 className="xl:text-5xl md:text-4xl font-bold tracking-tighter pb-5">
            Seduh Kopi dengan Nalar.
          </h2>
          <p className="text-sm md:text-base text-stone-100 leading-relaxed">
            Biji Kopi Specialty Lokal Nusantara. <br />
            Sangrai Segar, Pesan Instan via WhatsApp.
          </p>
        </div>
      </section>

      <section className="">
        <div className="mx-6 my-5 flex flex-col items-stretch gap-4 md:mx-12 md:flex-row md:items-center md:justify-start md:gap-6">
          <RoastForm
            value={searchQuery}
            onChange={setSearchQuery}
          />
          <RoastFilter
            activeRoast={selectedRoast}
            onSelectRoast={setSelectedRoast}
          />
        </div>
      </section>

      <section className="bg-ivory">
        <ProductCard
          products={rankedProducts}
          onResetSearch={() => setSearchQuery("")}
        />
      </section>
    </div>
  );
}
