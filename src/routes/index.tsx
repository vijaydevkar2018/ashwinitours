import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import europe from "@/assets/dest-europe.jpg";
import singapore from "@/assets/dest-singapore.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import gujarat from "@/assets/dest-gujarat.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import { Plane, Hotel, Briefcase, Heart, Users, Globe2, MapPin, Star, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashwini Tours — Customised Holidays, Flights & Group Tours" },
      { name: "description", content: "Plan your dream trip with Ashwini Tours. Domestic & international flights, hotels, honeymoon, family and group tours from Mumbai." },
    ],
  }),
  component: HomePage,
});

const destinations = [
  { name: "Europe", img: europe, tag: "International", price: "₹1,49,999" },
  { name: "Singapore", img: singapore, tag: "International", price: "₹74,999" },
  { name: "Dubai", img: dubai, tag: "International", price: "₹59,999" },
  { name: "Kashmir", img: kashmir, tag: "Domestic", price: "₹24,999" },
  { name: "Kerala", img: kerala, tag: "Domestic", price: "₹19,999" },
  { name: "Gujarat", img: gujarat, tag: "Domestic", price: "₹14,999" },
];

const services = [
  { icon: Plane, title: "Flight Booking", desc: "Best fares on domestic & international flights from leading airlines." },
  { icon: Hotel, title: "Hotel Booking", desc: "Hand-picked stays — from boutique to 5-star — anywhere you fly." },
  { icon: Briefcase, title: "Customised Packages", desc: "Tailor-made holidays designed around your taste, time and budget." },
  { icon: Users, title: "Group Tours", desc: "Curated group departures with experienced tour managers." },
  { icon: Heart, title: "Honeymoon & Family", desc: "Romantic escapes and family holidays planned to perfection." },
  { icon: Globe2, title: "Tourism Solutions", desc: "End-to-end solutions for travel & tourism businesses." },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={hero} alt="Tropical paradise" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="container mx-auto px-4 pt-24 text-white">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-widest border border-white/20">
                <Plane className="h-3.5 w-3.5" /> Since 1995 · Mumbai
              </span>
            </Reveal>
            <Reveal delay={150}>
              <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
                Explore the <em className="not-italic" style={{ color: "var(--brand-gold)" }}>world</em>
                <br /> with Ashwini Tours
              </h1>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-6 max-w-xl text-lg text-white/85">
                Customised holidays, group tours, flights and hotels — crafted by Arun Phadke and team for travellers who care about the details.
              </p>
            </Reveal>
            <Reveal delay={450}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-lg hover:scale-[1.02] transition"
                  style={{ backgroundColor: "var(--brand-gold)", color: "var(--brand-navy)" }}
                >
                  Explore Tours <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Get a Custom Quote
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Floating search card */}
          <Reveal delay={600}>
            <div className="mt-16 mx-auto max-w-5xl rounded-2xl bg-white/95 backdrop-blur p-6 md:p-8 grid md:grid-cols-4 gap-4 shadow-2xl text-foreground">
              {[
                { label: "Destination", placeholder: "Where to?", icon: MapPin },
                { label: "Travel Type", placeholder: "Honeymoon · Family · Group", icon: Users },
                { label: "Departure", placeholder: "Pick a date", icon: Plane },
                { label: "Travellers", placeholder: "2 Adults", icon: Heart },
              ].map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <span className="rounded-full p-2.5" style={{ backgroundColor: "var(--brand-navy)", color: "white" }}>
                    <f.icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{f.label}</p>
                    <input className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground" placeholder={f.placeholder} />
                  </div>
                </div>
              ))}
              <Link
                to="/contact"
                className="md:col-span-4 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white"
                style={{ backgroundColor: "var(--brand-red)" }}
              >
                Search Packages
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About strip */}
      <section className="py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>About Ashwini Tours</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">
              Travel partners who <span className="text-gradient">listen first</span>, plan later.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Founded by Arun Govind Phadke and headquartered in the heart of Girgaon, Mumbai, Ashwini Tours has helped thousands of families, couples and groups discover the world without the stress of planning.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { n: "25+", l: "Years Experience" },
                { n: "10K+", l: "Happy Travellers" },
                { n: "60+", l: "Destinations" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-3xl md:text-4xl font-bold text-gradient">{s.n}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={200}>
            <div className="relative">
              <img src={kerala} alt="Kerala" className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover" loading="lazy" />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-xl p-5 max-w-[220px]">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-2 text-sm font-semibold">Trusted by travellers</p>
                <p className="text-xs text-muted-foreground">across India & abroad</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>Top Destinations</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">Where would you like to <span className="text-gradient">go next?</span></h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <Reveal key={d.name} delay={i * 80}>
                <article className="tour-card group relative overflow-hidden rounded-3xl bg-card shadow-md">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={d.img} alt={d.name} className="tour-card__img h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--brand-navy)" }}>{d.tag}</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-2xl font-bold">{d.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-sm text-white/85">From <span className="font-semibold" style={{ color: "var(--brand-gold)" }}>{d.price}</span></p>
                      <Link to="/tours" className="text-xs font-semibold uppercase tracking-wider underline-offset-4 hover:underline">View →</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>Our Services</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">Everything you need, <span className="text-gradient">under one roof</span></h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="group h-full rounded-3xl border border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                  <span
                    className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: "var(--brand-navy)" }}
                  >
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl px-8 py-16 md:p-20 text-white" style={{ backgroundColor: "var(--brand-navy)" }}>
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-30 float-y" style={{ backgroundColor: "var(--brand-gold)" }} />
            <div className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full opacity-20" style={{ backgroundColor: "var(--brand-red)" }} />
            <div className="relative max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-gold)" }}>Ready to fly?</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold">Let's plan your next adventure together.</h2>
              <p className="mt-5 text-white/80">Talk to Arun directly — get a tailored itinerary and the best fare in 24 hours.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="tel:+919769710095" className="rounded-full px-7 py-3.5 text-sm font-semibold" style={{ backgroundColor: "var(--brand-gold)", color: "var(--brand-navy)" }}>Call +91 97697 10095</a>
                <a href="https://wa.me/919769710095" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold hover:bg-white/10">Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
