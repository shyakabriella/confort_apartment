import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="leading-none inline-block">
            <span className="font-display text-2xl font-semibold text-cream">COMFORT</span>
            <span className="block text-[10px] uppercase tracking-[0.4em] text-gold">Apartment</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Modern serviced apartments built around comfort, quiet, and considered detail.
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>Email. stay@comfortapartment.com</li>
            <li>Phone. +566 222 00 33</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/apartments" className="hover:text-gold transition-colors">Apartments</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/contact" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">My Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Melbourne, Australia</h4>
          <p className="text-sm leading-relaxed max-w-sm">
            269 King Str, 05th Floor, Utral House Building, Melbourne, VIC 3000, Australia.
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            <a href="#" className="hover:text-gold transition-colors" aria-label="Facebook">FB</a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="Instagram">IG</a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="Twitter">TW</a>
            <a href="#" className="hover:text-gold transition-colors" aria-label="YouTube">YT</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 text-xs text-cream/50">
          Copyright © COMFORT Apartment. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
