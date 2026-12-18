import banner from "../assets/img/banner.jpeg";
import RoastForm from "../components/catalog/RoastForm";
import RoastFilter from "../components/catalog/RoastFilter";
import ProductCard from "../components/catalog/ProductCard";

export default function Beranda() {
  return (
    <div className="flex flex-col h-screen">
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
        <div className="flex items-center justify-start mx-12 my-5 gap-6">
          <RoastForm/>

          <RoastFilter/>
        </div>
      </section>

      <section className="bg-ivory">
        <ProductCard/>
      </section>
    </div>
  );
}
