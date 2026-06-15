import { hero } from "@/data/content";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center px-6 pt-16">
      {/* 背景柔光，呼应苹果风的氛围感 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-content">
        <Reveal>
          <p className="text-base font-medium text-subtle">{hero.greeting}</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-2 text-6xl font-bold tracking-tight text-ink sm:text-7xl">
            {hero.name}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-xl font-medium text-subtle">{hero.tagline}</p>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-subtle">
            {hero.intro}
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-9 flex flex-wrap gap-3">
            {hero.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-all hover:border-ink/20 hover:shadow-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
