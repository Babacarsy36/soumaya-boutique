// Les collections en chapitres : au survol, la photo de la collection apparaît.
import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/collections";

export default function CollectionIndex({ collections }: { collections: Collection[] }) {
  return (
    <ol className="border-t border-ink/15">
      {collections.map((c) => (
        <li key={c.slug} className="border-b border-ink/15">
          <Link
            href={`/collections/${c.slug}`}
            className="group relative grid grid-cols-[1fr_auto] items-center gap-4 py-6 sm:gap-8 md:py-8"
          >
                        <span>
              <span className="block font-display text-5xl leading-none transition-[translate,color] duration-500 uppercase group-hover:translate-x-3 group-hover:text-accent sm:text-7xl lg:text-8xl">
                {c.name}
              </span>
              <span className="mt-2 block text-sm text-muted">{c.tagline}</span>
            </span>
            {/* Vignette sur téléphone, grande photo qui glisse au survol sur ordinateur */}
            <span className="relative h-20 w-16 shrink-0 overflow-hidden bg-mist md:pointer-events-none md:absolute md:right-40 md:top-1/2 md:z-10 md:h-60 md:w-48 md:-translate-y-1/2 md:-rotate-6 md:scale-75 md:opacity-0 md:transition md:duration-500 md:group-hover:rotate-3 md:group-hover:scale-100 md:group-hover:opacity-100">
              {c.image && <Image src={c.image} alt="" fill sizes="(min-width: 768px) 176px, 64px" className="object-cover" />}
            </span>
            <span
              className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-sm font-semibold transition-opacity duration-300 group-hover:opacity-0 md:block"
              aria-hidden="true"
            >
              Voir la collection
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
