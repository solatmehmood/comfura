// One header for every inner page: words on the left, one photo on the right.
const HEROES = ["ergonomic", "executive", "visitor"]; // names with wide photos in public/img

export function PageHead({ title, intro, hero, image, children }: { title: string; intro?: string; hero?: string; image?: string; children?: React.ReactNode }) {
  const wide = hero && HEROES.includes(hero) ? `/img/hero-${hero}` : null;
  const src = wide ? `${wide}.webp` : image;
  return (
    <section className="border-b border-line bg-surface">
      <div className={`mx-auto grid max-w-[1320px] ${src ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
        <div className="flex min-w-0 flex-col justify-center px-5 py-9 lg:px-8 lg:py-14">
          <h1 className="max-w-[14ch] font-serif text-[clamp(36px,4.4vw,56px)] leading-[1.06]">{title}</h1>
          {intro && <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-muted">{intro}</p>}
          {children}
        </div>
        {src && (
          <div className="relative order-first h-[220px] overflow-hidden bg-art sm:h-[320px] lg:order-none lg:h-[420px]">
            <img src={src} srcSet={wide ? `${wide}-m.webp 720w, ${wide}.webp 1600w` : undefined} sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : undefined} alt="" fetchPriority="high" className={`absolute inset-0 h-full w-full animate-[zoom_1.6s_var(--ease-arch)] object-cover ${wide ? "" : "object-[center_72%]"}`} />
          </div>
        )}
      </div>
    </section>
  );
}
