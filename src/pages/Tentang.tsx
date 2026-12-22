import AboutHero from "../components/about/AboutHero";
import AboutStory from "../components/about/AboutStory";
import AboutValues from "../components/about/AboutValues";
import OriginSpectrum from "../components/about/OriginSpectrum";
import OperationalStrip from "../components/about/OperationalStrip";

export default function Tentang() {
  return (
    <main className="flex-1 bg-ivory">
      <AboutHero />
      <AboutStory />
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 md:pb-14 md:px-12">
        <AboutValues />
      </section>
      <OriginSpectrum />
      <OperationalStrip />
    </main>
  );
}
