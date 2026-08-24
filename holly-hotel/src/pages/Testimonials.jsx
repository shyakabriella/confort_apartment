import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  return (
    <div>
      <PageHero
        title="Testimonials"
        tagline="What residents say"
        images={["https://picsum.photos/id/1082/1800/900"]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28">
        <Reveal className="max-w-xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-gold">Testimonials</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            What Residents Say
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal delay={(i % 2) * 150} key={t.id}>
              <div className="rounded-2xl border border-line p-8 hover:border-gold/40 transition-colors duration-300 bg-cream-soft">
                <p className="text-charcoal/80 leading-relaxed font-display text-xl">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gold/15 flex items-center justify-center font-display text-gold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">{t.name}</p>
                    <p className="text-sm text-charcoal-soft">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
