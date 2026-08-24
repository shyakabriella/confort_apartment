import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";

const features = [
  { title: "Prime Location", text: "Steps from the city center, waterfront, and key attractions." },
  { title: "24/7 Concierge", text: "Round-the-clock support for bookings, transport, and requests." },
  { title: "Fully Furnished", text: "Move-in ready units with premium fittings and fast Wi-Fi." },
];

export default function About() {
  return (
    <div>
      <PageHero
        title="About Us"
        tagline="Our story"
        images={[
          "https://picsum.photos/id/1043/1800/900",
          "https://picsum.photos/id/1074/1800/900",
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28 grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <img
            src="https://picsum.photos/id/1043/700/800"
            alt="COMFORT Apartment lobby"
            className="rounded-2xl w-full object-cover aspect-[7/8]"
          />
        </Reveal>
        <div>
          <Reveal>
            <p className="uppercase tracking-[0.3em] text-sm text-gold">Our story</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
              An Address Built On Quiet Detail.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg text-charcoal/80">
              Nullam quis justo posuere, feugiat nisi ac, vulputate ante. Phasellus sit amet
              accumsan turpis.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-4 text-charcoal-soft leading-relaxed">
              Phasellus vel accumsan odio. Sed ligula tellus, vestibulum eu est in, fermentum
              malesuada orci. Maecenas sagittis justo sit amet felis tincidunt dictum. Suspendisse
              potenti. Sed vehicula leo non augue mollis, ac auctor magna bibendum. Pellentesque
              habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-cream hover:bg-gold-soft transition-colors duration-300"
            >
              Get In Touch
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-soft py-28 border-y border-line">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-xl">
            <p className="uppercase tracking-[0.3em] text-sm text-gold">Why residents choose us</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
              What Sets Us Apart
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {features.map((f, i) => (
              <Reveal delay={i * 120} key={f.title}>
                <div className="rounded-2xl bg-cream p-8 border border-line hover:border-gold/40 hover:-translate-y-1.5 transition-all duration-300">
                  <h3 className="font-display text-xl font-semibold text-charcoal">{f.title}</h3>
                  <p className="mt-3 text-charcoal-soft leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28 grid gap-10 grid-cols-2 lg:grid-cols-4 text-center">
        {[
          { value: 48, label: "Total Units" },
          { value: 12, label: "Amenities" },
          { value: 20, suffix: "k", label: "Happy Residents" },
          { value: 6, label: "City Locations" },
        ].map((s, i) => (
          <Reveal delay={i * 100} key={s.label}>
            <p className="font-display text-5xl font-semibold text-gold">
              <CountUp end={s.value} suffix={s.suffix || ""} />
            </p>
            <p className="mt-2 text-sm uppercase tracking-wide text-charcoal-soft">{s.label}</p>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
