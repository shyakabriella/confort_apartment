import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import ApartmentCard from "../components/ApartmentCard";
import { apartments } from "../data/apartments";
import { blogPosts } from "../data/blogPosts";

const heroImages = [
  "https://picsum.photos/id/1080/1800/1100",
  "https://picsum.photos/id/1068/1800/1100",
];

function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0">
      {heroImages.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-cream" />
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-gold" : "w-1.5 bg-cream/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <HeroSlideshow />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-20">
          <Reveal>
            <p className="uppercase tracking-[0.35em] text-sm text-gold-soft">Welcome to</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 font-display text-6xl sm:text-8xl font-semibold leading-[0.95] max-w-3xl text-cream">
              COMFORT Apartment
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg max-w-md text-cream/80">
              Modern serviced apartments in the heart of the city — designed for extended stays,
              built around comfort.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/apartments"
                className="inline-block rounded-full bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-cream hover:bg-gold-soft transition-colors duration-300"
              >
                View Apartments
              </Link>
              <Link
                to="/about"
                className="inline-block rounded-full border border-cream/50 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-cream hover:border-gold hover:text-gold-soft transition-colors duration-300"
              >
                Discover More
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOKING WIDGET ---------- */}
      <section className="relative z-10 -mt-16 mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <form className="grid gap-6 rounded-2xl bg-cream p-8 shadow-xl sm:grid-cols-2 lg:grid-cols-5 lg:items-end border border-line">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Check-In
              </label>
              <input
                type="date"
                className="mt-2 w-full border-b border-line bg-transparent pb-2 font-display text-2xl text-charcoal focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Check-Out
              </label>
              <input
                type="date"
                className="mt-2 w-full border-b border-line bg-transparent pb-2 font-display text-2xl text-charcoal focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Apartments
              </label>
              <select className="mt-2 w-full border-b border-line bg-transparent pb-2 text-charcoal focus:outline-none focus:border-gold transition-colors">
                <option>01 Unit</option>
                <option>02 Units</option>
                <option>03 Units</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Promo Code
              </label>
              <input
                type="text"
                placeholder="Have a code?"
                className="mt-2 w-full border-b border-line bg-transparent pb-2 text-charcoal placeholder:text-charcoal-soft/50 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-cream hover:bg-gold-soft transition-colors duration-300"
            >
              Check Availability
            </button>
          </form>
        </Reveal>
      </section>

      {/* ---------- ABOUT PREVIEW ---------- */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28 grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <img
            src="https://picsum.photos/id/1076/700/800"
            alt="COMFORT Apartment interior"
            className="rounded-2xl w-full object-cover aspect-[7/8]"
          />
          <div className="absolute -bottom-6 -right-6 hidden sm:block bg-gold text-cream rounded-2xl px-8 py-6 shadow-xl">
            <p className="font-display text-4xl font-semibold">
              <CountUp end={12} suffix="+" />
            </p>
            <p className="text-xs uppercase tracking-wide">Years of Service</p>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="uppercase tracking-[0.3em] text-sm text-gold">Our story</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
              Living, Redefined.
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
              malesuada orci. Maecenas sagittis justo sit amet felis tincidunt dictum.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <Link
              to="/about"
              className="mt-8 inline-block rounded-full border border-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-gold hover:bg-gold hover:text-cream transition-colors duration-300"
            >
              Read Our Full Story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- APARTMENTS PREVIEW ---------- */}
      <section className="bg-cream-soft py-28 border-y border-line">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-gold">Discover our units</p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
                Featured Apartments
              </h2>
            </div>
            <Link
              to="/apartments"
              className="rounded-full border border-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-gold hover:bg-gold hover:text-cream transition-colors duration-300"
            >
              View All Apartments
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {apartments.slice(0, 4).map((unit, i) => (
              <Reveal delay={(i % 4) * 100} key={unit.id}>
                <ApartmentCard unit={unit} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 grid gap-10 grid-cols-2 lg:grid-cols-4 text-center">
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
              <p className="mt-2 text-sm uppercase tracking-wide text-cream/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- BLOG PREVIEW ---------- */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gold">Our journal</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
              Latest News
            </h2>
          </div>
          <Link
            to="/blog"
            className="rounded-full border border-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-gold hover:bg-gold hover:text-cream transition-colors duration-300"
          >
            Visit Journal
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((p, i) => (
            <Reveal delay={i * 120} key={p.id}>
              <article className="group rounded-2xl overflow-hidden bg-cream-soft border border-line hover:border-gold/40 transition-colors duration-300">
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wide text-gold">
                    {p.date} / By {p.author}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-charcoal leading-snug">
                    {p.title}
                  </h3>
                  <Link
                    to="/blog"
                    className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-charcoal-soft group-hover:text-gold transition-colors"
                  >
                    Read More +
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CLIENT LOGOS (marquee) ---------- */}
      <section className="py-14 overflow-hidden border-t border-line">
        <div className="flex w-max animate-marquee">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center gap-16 px-8">
              {["ONE", "AURA", "NIMBUS", "VESTA", "MAPLE", "ECHO"].map((name) => (
                <span key={name + dup} className="font-display text-2xl tracking-widest text-charcoal/25">
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
