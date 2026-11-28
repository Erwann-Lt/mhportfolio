import type { ReactNode } from 'react';

/** Mise en page sobre et lisible pour les textes juridiques. */
export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: ReactNode }) {
  return (
    <article className="px-5 pt-32 pb-32 sm:px-8 sm:pt-40">
      <p className="mb-6 text-xs tracking-[0.2em] text-ash uppercase">({eyebrow})</p>
      <h1 className="max-w-5xl font-display text-6xl leading-[0.9] uppercase sm:text-8xl">{title}</h1>
      {updated && <p className="mt-6 text-xs tracking-[0.2em] text-ash uppercase">Mise à jour : {updated}</p>}
      <div className="mt-16 grid gap-12 md:grid-cols-12">
        <div className="space-y-12 md:col-span-8 md:col-start-5 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-flame [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:uppercase [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-4 [&_section]:border-t [&_section]:border-line [&_section]:pt-8 [&_ul]:mt-4 [&_ul]:space-y-2 text-lg leading-relaxed text-bone/85">
          {children}
        </div>
      </div>
    </article>
  );
}

/** Affiche la valeur, ou un repère « à compléter » bien visible si elle est vide. */
export function Fill({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <mark className="bg-flame/20 px-1 text-flame">[{label} à compléter]</mark>;
}
