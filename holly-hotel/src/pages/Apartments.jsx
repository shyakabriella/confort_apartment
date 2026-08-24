import { useState } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ApartmentCard from "../components/ApartmentCard";
import { apartments, apartmentCategories } from "../data/apartments";

export default function Apartments() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? apartments : apartments.filter((u) => u.category === active);

  return (
    <div>
      <PageHero
        title="Our Apartments"
        tagline="Discover our units"
        images={[
          "https://picsum.photos/id/1060/1800/900",
          "https://picsum.photos/id/1076/1800/900",
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28">
        <Reveal className="flex flex-wrap justify-center gap-3">
          {apartmentCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${
                active === cat
                  ? "bg-gold text-cream"
                  : "bg-cream-soft text-charcoal-soft hover:text-gold border border-line"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((unit, i) => (
            <Reveal delay={(i % 3) * 100} key={unit.id}>
              <ApartmentCard unit={unit} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
