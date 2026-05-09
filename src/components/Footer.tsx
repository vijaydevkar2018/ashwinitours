import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { MapPin, Phone, Mail, Plane } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 text-white" style={{ backgroundColor: "var(--brand-navy)" }}>
      <div className="container mx-auto px-4 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="bg-white inline-flex p-3 rounded-lg">
            <img src={logo} alt="Ashwini Tours" className="h-12 w-auto" />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/75">
            Ashwini Tours — your trusted travel partner since years, crafting unforgettable journeys across India and the world.
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/75">
            <Plane className="h-4 w-4" style={{ color: "var(--brand-gold)" }} />
            <span>Travel Agent · Tour Operator</span>
          </div>
        </div>

        <div>
          <h4 className="text-base font-semibold mb-5" style={{ color: "var(--brand-gold)" }}>Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white text-white/75 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white text-white/75 transition">About Us</Link></li>
            <li><Link to="/tours" className="hover:text-white text-white/75 transition">Tour Packages</Link></li>
            <li><Link to="/blog" className="hover:text-white text-white/75 transition">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-white text-white/75 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-semibold mb-5" style={{ color: "var(--brand-gold)" }}>Services</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li>Air Tickets — Domestic & International</li>
            <li>Hotel Bookings</li>
            <li>Customised Holiday Packages</li>
            <li>Group Tours</li>
            <li>Honeymoon & Family Tours</li>
            <li>Tourism Business Solutions</li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-semibold mb-5" style={{ color: "var(--brand-gold)" }}>Get In Touch</h4>
          <ul className="space-y-4 text-sm text-white/85">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "var(--brand-gold)" }} />
              <span>2/11-13, Angrewadi, V.P. Road, Girgaon, Mumbai – 400 004, India</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0" style={{ color: "var(--brand-gold)" }} />
              <a href="tel:+919769710095" className="hover:text-white">+91 97697 10095</a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 shrink-0" style={{ color: "var(--brand-gold)" }} />
              <a href="mailto:ashwinitoursonline@gmail.com" className="hover:text-white break-all">ashwinitoursonline@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Ashwini Tours · Arun Govind Phadke. All rights reserved.</p>
          <p>Crafted with care for explorers worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
