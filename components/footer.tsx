import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-12 lg:px-20">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-block size-[18px] shrink-0 rounded-md bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-400"
            aria-hidden
          />
          <p className="text-caption text-[var(--text-dimmer)]">{footer.meta}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-caption text-[var(--text-dim)]">
          {footer.links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
