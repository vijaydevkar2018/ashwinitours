import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import europe from "@/assets/dest-europe.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import { Calendar, ArrowRight, User } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Travel Blog — Ashwini Tours" },
      { name: "description", content: "Travel tips, destination guides and stories from Ashwini Tours — your Mumbai-based travel partner." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  { id: 1, img: blog1, date: "May 02, 2026", author: "Arun Phadke", title: "10 essential tips for first-time international travellers", excerpt: "From visas and forex to seat selection and travel insurance — everything you need to know before your first flight abroad." },
  { id: 2, img: blog2, date: "Apr 18, 2026", author: "Ashwini Team", title: "Europe in 10 days: a slow-travel itinerary that actually works", excerpt: "Skip the city-a-day rush. Here's how to experience Europe deeply without burning out by day three." },
  { id: 3, img: blog3, date: "Apr 04, 2026", author: "Ashwini Team", title: "Honeymoon destinations under ₹1.5 lakh per couple", excerpt: "Bali, Maldives, Phuket and beyond — handpicked romantic getaways that don't break the bank." },
  { id: 4, img: kashmir, date: "Mar 22, 2026", author: "Arun Phadke", title: "Best time to visit Kashmir: a month-by-month guide", excerpt: "Tulips in April, snow in January — pick the right season for the experience you want." },
  { id: 5, img: dubai, date: "Mar 09, 2026", author: "Ashwini Team", title: "Dubai on a budget: 5 days, all the highlights", excerpt: "Burj Khalifa, desert safari, Marina cruise and more — without flying business class." },
  { id: 6, img: europe, date: "Feb 27, 2026", author: "Ashwini Team", title: "Schengen visa from India: a step-by-step checklist", excerpt: "Documents, appointments and timelines — make your application smooth and stress-free." },
];

function BlogPage() {
  return (
    <>
      <PageBanner title="Blog" subtitle="Stories & travel tips" />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <article className="tour-card overflow-hidden rounded-3xl bg-card shadow-md h-full flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt={p.title} className="tour-card__img h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{p.date}</span>
                      <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" />{p.author}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold leading-snug">{p.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
                    <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--brand-red)" }}>
                      Read more <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
