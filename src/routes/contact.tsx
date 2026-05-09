import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ashwini Tours — Mumbai Travel Agent" },
      { name: "description", content: "Reach Ashwini Tours in Girgaon, Mumbai. Call +91 97697 10095 or email ashwinitoursonline@gmail.com to plan your next holiday." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = `Hi Ashwini Tours,%0A%0AName: ${data.get("name")}%0AEmail: ${data.get("email")}%0APhone: ${data.get("phone")}%0ADestination: ${data.get("destination")}%0A%0A${data.get("message")}`;
    window.open(`https://wa.me/919769710095?text=${msg}`, "_blank");
    setSent(true);
  }

  return (
    <>
      <PageBanner title="Contact" subtitle="Let's plan your trip" />

      <section className="py-16">
        <div className="container mx-auto px-4 grid gap-8 md:grid-cols-3">
          {[
            { icon: MapPin, title: "Visit our office", lines: ["2/11-13, Angrewadi,", "V.P. Road, Girgaon,", "Mumbai – 400 004, India"] },
            { icon: Phone, title: "Call or WhatsApp", lines: ["+91 97697 10095", "Mon – Sat · 10am – 7pm"], href: "tel:+919769710095" },
            { icon: Mail, title: "Email us", lines: ["ashwinitoursonline@gmail.com"], href: "mailto:ashwinitoursonline@gmail.com" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <a href={c.href ?? "#"} className="block h-full rounded-3xl bg-card p-8 shadow-sm hover:shadow-xl transition text-center">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: "var(--brand-red)" }}>
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                <div className="mt-3 text-sm text-muted-foreground space-y-0.5">
                  {c.lines.map((l) => <p key={l}>{l}</p>)}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="rounded-3xl bg-card p-8 md:p-10 shadow-md">
              <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--brand-red)" }}>Send a message</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">Tell us about your <span className="text-gradient">dream trip</span></h2>

              <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input required name="name" placeholder="Full name" className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                  <input required name="email" type="email" placeholder="Email" className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input required name="phone" placeholder="Phone / WhatsApp" className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                  <input name="destination" placeholder="Destination of interest" className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <textarea required name="message" rows={5} placeholder="Tell us about your travel plans…" className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring resize-none" />
                <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white" style={{ backgroundColor: "var(--brand-navy)" }}>
                  <MessageCircle className="h-4 w-4" /> Send via WhatsApp
                </button>
                {sent && <p className="text-xs text-muted-foreground text-center">Opening WhatsApp… if nothing happens, please call +91 97697 10095.</p>}
              </form>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="overflow-hidden rounded-3xl shadow-md h-full min-h-[500px]">
              <iframe
                title="Ashwini Tours location"
                src="https://www.google.com/maps?q=V.P.%20Road,%20Girgaon,%20Mumbai%20400004&output=embed"
                className="h-full w-full min-h-[500px] border-0"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
