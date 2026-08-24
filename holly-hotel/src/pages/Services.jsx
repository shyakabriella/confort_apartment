import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

const services = [
  { title: "Concierge", text: "Round-the-clock support for bookings, transport, and requests." },
  { title: "Housekeeping", text: "Daily or on-demand cleaning, always on your schedule." },
  { title: "Fully Furnished", text: "Move-in ready units with premium fittings and fast Wi-Fi." },
  { title: "Airport Transfer", text: "Maecenas sagittis justo sit amet felis tincidunt dictum." },
  { title: "Fitness & Wellness", text: "On-site gym, sauna, and wellness suite for every resident." },
  { title: "Event Hosting", text: "Private lounges and rooftop spaces available for bookings." },
];

export default function Services() {
  return (
    <div>
      <PageHero
        title="Our Services"
        tagline="What we offer"
        images={["https://picsum.photos/id/1058/1800/900"]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28">
        <Reveal className="max-w-xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-gold">What we offer</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            Everything You Need, In One Stay
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal delay={(i % 3) * 120} key={s.title}>
              <div className="group rounded-2xl bg-cream-soft p-8 border border-line hover:border-gold/40 hover:-translate-y-1.5 transition-all duration-300">
                <h3 className="font-display text-2xl font-semibold text-charcoal group-hover:text-gold transition-colors">
                  {s.title}
                </h3>
                <p className="mt-3 text-charcoal-soft leading-relaxed">{s.text}</p>
                <span className="mt-5 inline-block text-sm font-semibold uppercase tracking-wide text-gold">
                  Read More +
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
