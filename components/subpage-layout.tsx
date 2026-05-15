import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { cn } from "@/lib/cn";

export function SubpageLayout({
  title,
  description,
  back,
  children,
  className,
}: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
  children: ReactNode;
  className?: string;
}) {
  return (
    <>
      <Nav />
      <main className={cn("relative min-h-[72vh] pt-32 pb-24", className)}>
        <div className="mx-auto max-w-[800px] px-6 md:px-12 lg:px-20">
          {back ? (
            <Link
              href={back.href}
              className="text-caption mb-8 inline-flex text-[var(--text-dimmer)] transition-colors hover:text-white"
            >
              ← {back.label}
            </Link>
          ) : null}
          <h1 className="text-display-lg">{title}</h1>
          {description ? (
            <p className="text-body-lg mt-4 max-w-[640px]">{description}</p>
          ) : null}
          <div className="doc-prose mt-12">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
