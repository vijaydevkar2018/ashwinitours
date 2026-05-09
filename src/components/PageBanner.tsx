import banner from "@/assets/banner.jpg";

export function PageBanner({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${banner})` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/60 to-background" />
      <div className="container mx-auto px-4 text-center">
        <p className="watermark-title select-none">{title}</p>
        <h1 className="-mt-12 md:-mt-20 text-4xl md:text-6xl font-bold text-gradient">
          {subtitle ?? title}
        </h1>
        <div className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <span>Home</span>
          <span>/</span>
          <span className="text-primary font-medium">{title}</span>
        </div>
      </div>
    </section>
  );
}
