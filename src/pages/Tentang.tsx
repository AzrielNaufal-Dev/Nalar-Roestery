import bannerTentang from "../assets/img/banner_tentang_kami.jpeg";
import editorialTentang from "../assets/img/editorial_tentang_kami.jpeg";
import coffees from "../data/coffees.json";
import {
  ArrowRight,
  AtSign,
  Calendar,
  Coffee,
  Flame,
  MapPin,
  Tag,
} from "lucide-react";
import { Link } from "react-router-dom";

const originCards = [
  { name: "Aceh", id: "gayo-pantan-musara", color: "#D8C7B2", roast: "Light Roast" },
  { name: "Bali", id: "kintamani-catur", color: "#B88B61", roast: "Medium Roast" },
  { name: "Sulawesi Selatan", id: "toraja-sapan", color: "#54372B", roast: "Dark Roast" },
  { name: "NTT", id: "flores-bajawa", color: "#2E2D2B", roast: "Dark Roast" },
];

const values = [
  {
    icon: Flame,
    title: "Sangrai Segar (Small Batch)",
    description: "Disangrai berkala agar aroma optimal.",
  },
  {
    icon: Tag,
    title: "Asal & Profil Rasa Jelas",
    description: "Daerah asal, roast level, dan tasting notes transparan.",
  },
  {
    icon: Coffee,
    title: "Ramah untuk Semua",
    description: "Cocok untuk V60, French press, atau espresso.",
  },
];

export default function Tentang() {
  return (
    <main className="flex-1 bg-ivory">
      <section className="relative h-48 w-full overflow-hidden md:h-52">
        <img
          src={bannerTentang}
          alt="Tentang Nalar Roastery"
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(78,47,30,0.96)_0%,rgba(78,47,30,0.82)_100%)] md:bg-[linear-gradient(to_right,#5c2d16_0%,rgba(92,45,22,0.9)_48%,rgba(92,45,22,0.45)_78%,rgba(92,45,22,0)_100%)]" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white md:items-start md:px-12 md:text-left">
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl xl:text-5xl">
            Di Balik Setiap Biji
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-100 md:text-base">
            Mengenal filosofi sangrai yang jujur, masuk akal, dan ramah untuk semua.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 md:px-12">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-12">
          <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl border border-sand-border shadow-sm">
            <img
              src={editorialTentang}
              alt="Cerita sangrai dan filosofi Nalar"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Filosofi Nalar
            </h2>
            <p className="mt-5 text-sm leading-7 text-taupe md:text-base">
              Kami percaya minum kopi specialty tidak perlu terasa rumit atau bikin minder.
              Lewat nama Nalar, kami ingin membantu memahami rasa, asal biji, dan cara seduh
              secara masuk akal dan jujur—tanpa bahasa yang terlalu teknis.
            </p>
            <p className="mt-4 text-sm leading-7 text-taupe md:text-base">
              Bermula dari home roasting skala kecil, kini kami bermitra dengan petani kopi
              lokal di Aceh, Bali, Toraja, dan Flores. Fokus kami simpel: harga yang wajar bagi
              petani, kualitas sangrai yang konsisten bagi penikmat.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {values.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex h-full items-start gap-4 rounded-2xl border border-sand-border bg-surface p-5"
            >
              <Icon
                className="h-6 w-6 shrink-0 text-coffee"
                strokeWidth={1.5}
              />
              <div>
                <h3 className="font-display text-sm font-bold text-ink md:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-taupe">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sand/40 px-4 py-12 sm:px-6 md:py-14 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Jejak Asal Nusantara
            </h2>
            <p className="mt-2 text-sm text-taupe">
              Biji pilihan langsung dari berbagai pelosok negeri
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {originCards.map((origin) => {
              const coffee = coffees.find((item) => item.id === origin.id);
              if (!coffee) return null;

              return (
                <Link
                  key={origin.name}
                  to={`/?roast=${encodeURIComponent(origin.roast)}`}
                  className="group rounded-xl border border-sand-border bg-surface p-4 text-left shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-caramel hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: origin.color }}
                    />
                    <h3 className="flex-1 font-display text-sm font-bold text-ink">
                      {origin.name}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 text-coffee transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="mt-4 border-t border-sand-border pt-3">
                    <p className="text-sm font-semibold text-ink">{coffee.name}</p>
                    <p className="mt-1 text-xs leading-5 text-taupe">
                      {coffee.tasting.join(", ")}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-flex rounded-lg bg-espresso px-6 py-3 font-medium text-white transition-colors hover:bg-coffee focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60"
            >
              Lihat Katalog Kopi
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-sand-border bg-sand/70">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 text-sm text-taupe sm:px-6 md:grid-cols-3 md:items-center md:px-12">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>Kemang, Jakarta Selatan</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>Jadwal Sangrai: Senin, Rabu, Jumat</span>
          </div>
          <a
            href="https://instagram.com/nalarroastery"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-coffee"
          >
            <AtSign className="h-4 w-4 text-coffee" strokeWidth={1.5} />
            <span>@nalarroastery</span>
          </a>
        </div>
      </section>
    </main>
  );
}