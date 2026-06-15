import { footer, site } from "@/data/content";
import { Reveal } from "./reveal";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40 px-6 py-24">
      <div className="mx-auto max-w-content text-center">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {footer.note}
          </h2>
          <a
            href={`mailto:${footer.email}`}
            className="mt-6 inline-block text-lg font-medium text-accent transition-opacity hover:opacity-70"
          >
            {footer.email}
          </a>
          <div className="mt-10 flex justify-center gap-6">
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-sm text-subtle transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-12 text-sm text-faint">
            © {new Date().getFullYear()} {site.name}. 用 Next.js 构建。
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
