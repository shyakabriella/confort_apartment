import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <div>
      <PageHero
        title="Contact"
        tagline="Get in touch"
        images={["https://picsum.photos/id/1071/1800/900"]}
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-28 grid gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="uppercase tracking-[0.3em] text-sm text-gold">Get in touch</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-charcoal">
            We'd Love To Hear From You
          </h2>
          <p className="mt-6 text-charcoal-soft leading-relaxed max-w-md">
            Nam ornare metus vel tempor tincidunt. Duis erat erat, sagittis nec euismod eu,
            hendrerit in justo.
          </p>
          <div className="mt-8 space-y-4 text-charcoal/80">
            <p><span className="font-semibold text-gold">Address.</span> 269 King Str, 05th Floor, Utral House Building, Melbourne, VIC 3000, Australia.</p>
            <p><span className="font-semibold text-gold">Email.</span> stay@comfortapartment.com</p>
            <p><span className="font-semibold text-gold">Phone.</span> +566 222 00 33</p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <form className="rounded-2xl border border-line p-8 space-y-5 bg-cream-soft">
            <div className="grid gap-5 sm:grid-cols-2">
              <input type="text" placeholder="Your Name" className="rounded-lg border border-line bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft focus:outline-none focus:border-gold transition-colors" />
              <input type="email" placeholder="Your Email" className="rounded-lg border border-line bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft focus:outline-none focus:border-gold transition-colors" />
            </div>
            <input type="text" placeholder="Subject" className="w-full rounded-lg border border-line bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft focus:outline-none focus:border-gold transition-colors" />
            <textarea rows={5} placeholder="Your Message" className="w-full rounded-lg border border-line bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft focus:outline-none focus:border-gold transition-colors" />
            <button type="submit" className="rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-cream hover:bg-gold-soft transition-colors duration-300">
              Send Message
            </button>
          </form>
        </Reveal>
      </section>

      <div className="h-80 w-full">
        <iframe
          title="COMFORT Apartment location"
          className="h-full w-full"
          loading="lazy"
          src="https://www.google.com/maps?q=Melbourne%20Australia&output=embed"
        />
      </div>
    </div>
  );
}
