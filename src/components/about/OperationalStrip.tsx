import { AtSign, Calendar, MapPin } from "lucide-react";
import { BRAND } from "../../config/brand";

export default function OperationalStrip() {
  return (
    <section className="w-full border-t border-sand-border bg-sand/70">
      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-taupe sm:px-6 md:grid-cols-3 md:items-center md:px-12 md:py-5 md:pb-5">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-coffee" strokeWidth={1.5} />
          <span>{BRAND.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-coffee" strokeWidth={1.5} />
          <span>Jadwal Sangrai: {BRAND.roastSchedule}</span>
        </div>
        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-colors hover:text-coffee"
        >
          <AtSign className="h-4 w-4 text-coffee" strokeWidth={1.5} />
          <span>{BRAND.instagramHandle}</span>
        </a>
      </div>
    </section>
  );
}
