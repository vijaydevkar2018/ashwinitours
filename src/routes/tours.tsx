import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { useState } from "react";
import europe from "@/assets/dest-europe.jpg";
import singapore from "@/assets/dest-singapore.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import gujarat from "@/assets/dest-gujarat.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import { Calendar, MapPin, Star, Users } from "lucide-react";

export const Route = createFileRoute("/tours")({
  head: () => ({
    meta: [
      { title: "Tour Packages — Ashwini Tours" },
      { name: "description", content: "Browse curated domestic and international tour packages — Europe, Singapore, Dubai, Kashmir, Kerala, Gujarat and more." },
    ],
  }),
  component: ToursPage,
});

const allTours = [
  { id: 1, name: "Romantic Europe Escape", dest: "Europe", img: europe, days: "9N / 10D", group: "2-12", price: 149999, type: "International", rating: 4.9 },
  { id: 2, name: "Singapore City & Sentosa", dest: "Singapore", img: singapore, days: "5N / 6D", group: "2-20", price: 74999, type: "International", rating: 4.8 },
  { id: 3, name: "Dubai Desert & Skyline", dest: "Dubai", img: dubai, days: "5N / 6D", group: "2-25", price: 59999, type: "International", rating: 4.7 },
  { id: 4, name: "Kashmir Paradise Trail", dest: "Kashmir", img: kashmir, days: "6N / 7D", group: "2-15", price: 24999, type: "Domestic", rating: 4.9 },
  { id: 5, name: "Backwaters of Kerala", dest: "Kerala", img: kerala, days: "5N / 6D", group: "2-10", price: 19999, type: "Domestic", rating: 4.8 },
  { id: 6, name: "Gujarat Heritage Tour", dest: "Gujarat", img: gujarat, days: "6N / 7D", group: "4-30", price: 14999, type: "Domestic", rating: 4.6 },
];

const filters = ["All", "Domestic", "International"] as const;

function ToursPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? allTours : allTours.filter((t) => t.type === active);

  return (
    <>
      <PageBanner title="Packages" subtitle="Find your perfect tour" />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{list.length}</span> of {allTours.length} packages
              </p>
              <div className="flex gap-2 rounded-full bg-secondary p-1">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                      active === f ? "text-white shadow" : "text-foreground/70 hover:text-foreground"
                    }`}
                    style={active === f ? { backgroundColor: "var(--brand-navy)" } : undefined}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {list.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <article className="tour-card overflow-hidden rounded-3xl bg-card shadow-md h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={t.img} alt={t.name} className="tour-card__img h-full w-full object-cover" loading="lazy" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--brand-navy)" }}>{t.type}</span>
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ backgroundColor: "var(--brand-red)" }}>
                      <Star className="h-3 w-3 fill-current" /> {t.rating}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {t.dest}
                    </div>
                    <h3 className="mt-2 text-xl font-bold">{t.name}</h3>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-muted-foreground border-t border-b py-3">
                      <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{t.days}</span>
                      <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{t.group} pax</span>
                    </div>
                    <div className="mt-5 flex items-end justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">From</p>
                        <p className="text-2xl font-bold text-gradient">₹{t.price.toLocaleString("en-IN")}</p>
                      </div>
                      <a
                        href={`https://wa.me/919769710095?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(t.name)}`}
                        target="_blank" rel="noreferrer"
                        className="rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                        style={{ backgroundColor: "var(--brand-navy)" }}
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-3xl px-8 py-12 text-white text-center" style={{ backgroundColor: "var(--brand-navy)" }}>
              <h3 className="text-3xl font-bold">Don't see your dream destination?</h3>
              <p className="mt-3 text-white/80">We design 100% customised itineraries — anywhere in the world.</p>
              <Link to="/contact" className="mt-6 inline-flex rounded-full px-7 py-3 text-sm font-semibold" style={{ backgroundColor: "var(--brand-gold)", color: "var(--brand-navy)" }}>
                Build my custom trip
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
