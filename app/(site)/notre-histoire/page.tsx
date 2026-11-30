import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getCategories } from "@/lib/catalogue";
import { getAbout } from "@/lib/site";

export const metadata: Metadata = { title: "Notre histoire" };

const values = [
  { title: "Choisir", text: "Chaque pièce est vue, touchée ou sentie avant d’entrer en boutique." },
  { title: "Conseiller", text: "On vous aide à trouver le bon tissu, la bonne quantité, le bon parfum." },
  { title: "Livrer", text: "À Dakar comme en région, votre commande arrive vite et bien emballée." },
];

export default async function NotreHistoire() {
  const [about, categories] = await Promise.all([getAbout(), getCategories()]);
  const image = about.image ?? categories[0]?.image;
  const [first, ...rest] = about.paragraphs;

  return (
    <>
      <PageHero title={about.title} />

      <section className="container-page grid gap-14 py-20 md:grid-cols-2 md:items-center lg:py-28">
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          {image && <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
        </div>
        <div className="md:pl-8">
          {first && (
            <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">
              {first}
            </p>
          )}
          <div className="mt-6 space-y-5 leading-relaxed text-muted">
            {rest.map((p, i) => (
              <p key={i}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page border-t border-line py-16 lg:py-24">
        <h2 className="font-display text-4xl sm:text-5xl">Notre façon de faire</h2>
        <dl className="mt-8 max-w-3xl divide-y divide-line">
          {values.map((v) => (
            <div key={v.title} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <dt className="font-display text-3xl uppercase leading-none">{v.title}</dt>
              <dd className="text-muted">{v.text}</dd>
            </div>
          ))}
        </dl>
        <Link href="/boutique" className="btn-dark mt-10">
          Voir la boutique
        </Link>
      </section>
    </>
  );
}
