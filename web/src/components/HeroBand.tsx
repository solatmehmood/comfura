// Shared top of the About, Contact and shop pages: centred words on a darkened photo.
// The card that follows is pulled up over it with HERO_CARD.
export const HERO_CARD = "relative z-10 mx-auto -mt-24 max-w-[1120px] overflow-hidden rounded-2xl bg-surface shadow-[0_30px_70px_-30px_rgb(0_0_0/0.35)] lg:-mt-28";

export function HeroBand({ image, title, intro, compact }: { image: "ergonomic" | "executive" | "visitor"; title: string; intro: string; compact?: boolean }) {
  const src = `/img/hero-${image}`;
  return (
    <header className={`relative isolate overflow-hidden bg-ink px-5 text-center text-white ${compact ? "pb-32 pt-9 lg:pt-12" : "pb-36 pt-16 lg:pb-44 lg:pt-24"}`}>
      <img srcSet={`${src}-m.webp 720w, ${src}.webp 1600w`} sizes="100vw" src={`${src}.webp`} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full animate-[zoom_1.6s_var(--ease-arch)] object-cover" />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      {/* Darker still behind the words, so they stay clear over a busy photo. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_75%_at_50%_42%,rgb(28_28_29/0.75),transparent)]" />
      <h1 className="text-balance font-serif text-[clamp(38px,5vw,60px)] font-medium leading-[1.08] [text-shadow:0_2px_18px_rgb(0_0_0/0.55)]">{title}</h1>
      <p className="mx-auto mt-4 max-w-[46ch] text-balance text-lg font-medium leading-relaxed text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.6)] sm:text-[19px]">{intro}</p>
    </header>
  );
}
