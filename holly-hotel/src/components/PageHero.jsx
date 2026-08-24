import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";

/**
 * Independent-page hero. Accepts one or two images — if two are given,
 * they crossfade like the homepage hero, so every page can have its own
 * living hero, not just a static banner.
 */
export default function PageHero({ title, crumb, images, tagline }) {
  const imgs = images && images.length ? images : ["https://picsum.photos/id/1071/1800/900"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (imgs.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % imgs.length), 5500);
    return () => clearInterval(t);
  }, [imgs.length]);

  return (
    <section className="relative min-h-[65vh] flex items-center overflow-hidden">
      {imgs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal/80" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-20 text-cream text-center w-full">
        <Reveal>
          {tagline && (
            <p className="uppercase tracking-[0.35em] text-sm text-gold-soft">{tagline}</p>
          )}
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-semibold">{title}</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.25em] text-cream/70">
            <Link to="/" className="hover:text-gold-soft transition-colors">
              Home
            </Link>{" "}
            / <span className="text-gold-soft">{crumb || title}</span>
          </p>
        </Reveal>
      </div>

      {imgs.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {imgs.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-gold" : "w-1.5 bg-cream/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
