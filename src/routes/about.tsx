import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import founder from "@/assets/founder.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import { Award, ShieldCheck, Smile, MapPin } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ashwini Tours — Arun Phadke | Mumbai Travel Agent" },
      { name: "description", content: "Meet Arun Govind Phadke and learn the story behind Ashwini Tours — a trusted Mumbai-based travel agent and tour operator." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" subtitle="Explore the world with us" />

      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative">
              <img src={founder} alt="Arun Phadke" className="rounded-3xl shadow-2xl w-full aspect-square object-cover" loading="lazy" />
              <div className="absolute -bottom-8 -right-6 bg-card rounded-2xl shadow-xl p-6 max-w-[240px]">
                <p className="text-3xl font-bold text-gradient">25+</p>
                <p className="mt-1 text-sm font-semibold">Years of crafting journeys</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>Our Story</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">A Mumbai story of <span className="text-gradient">wanderlust & trust</span></h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Ashwini Tours was founded by <strong>Arun Govind Phadke</strong> with a simple belief — that great travel begins with great listening. From a small office in Girgaon, the company has grown into a trusted name for Indian and international holidays, group departures, and bespoke itineraries.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether it's a honeymoon in the Maldives, a family pilgrimage to Kashmir, a corporate group tour to Singapore, or a Europe summer escape — every Ashwini Tours itinerary is hand-built with care, transparency and personal attention.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm">
              <MapPin className="h-5 w-5" style={{ color: "var(--brand-red)" }} />
              <span>2/11-13, Angrewadi, V.P. Road, Girgaon, Mumbai – 400 004</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>Why travellers choose us</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">Three reasons we're <span className="text-gradient">different</span></h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Award, title: "Personal attention", desc: "You speak directly with Arun and a small senior team — not a call centre." },
              { icon: ShieldCheck, title: "Transparent pricing", desc: "Clear, itemised quotes. No hidden charges, no surprise add-ons." },
              { icon: Smile, title: "Travellers, not tourists", desc: "Itineraries crafted for the way you want to experience a place." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <div className="rounded-3xl bg-card p-8 shadow-sm h-full">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: "var(--brand-navy)" }}>
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <img src={kerala} alt="Kerala backwaters" className="rounded-3xl shadow-xl w-full aspect-[4/3] object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={150}>
            <h3 className="text-3xl md:text-4xl font-bold">Our mission</h3>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              To make every journey feel personal — from the first phone call to the last boarding pass. We are committed to giving every traveller a seamless experience, whether they're flying domestic or planning a once-in-a-lifetime international holiday.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Domestic & international flight bookings","Hotel reservations worldwide","Customised holiday packages","Honeymoon, family & luxury holidays","Group tours & pilgrimages","End-to-end tourism business solutions"].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--brand-red)" }} />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
