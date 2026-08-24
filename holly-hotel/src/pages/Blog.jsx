import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  return (
    <div>
      <PageHero
        title="Journal"
        crumb="Blog"
        tagline="Our journal"
        images={["https://picsum.photos/id/1031/1800/900"]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p, i) => (
            <Reveal delay={(i % 3) * 120} key={p.id}>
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
                  <p className="mt-3 text-sm text-charcoal-soft leading-relaxed">{p.excerpt}</p>
                  <span className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-charcoal-soft group-hover:text-gold transition-colors">
                    Read More +
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
