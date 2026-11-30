import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CollectionIndex from "@/components/CollectionIndex";
import PageHero from "@/components/PageHero";
import { fromPrice } from "@/lib/catalogue";
import { getCollection, getCollections, getLooks } from "@/lib/collections";
import { formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getCollection((await params).slug);
  if (!collection) return {};
  return {
    title: `Collection ${collection.name}`,
    description: collection.tagline,
    openGraph: { images: collection.image ? [collection.image] : [] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const [collection, collections] = await Promise.all([getCollection(slug), getCollections()]);
  if (!collection) notFound();
  const looks = await getLooks(collection);
  const others = collections.filter((c) => c.slug !== slug);

  return (
    <>
      <PageHero
        title={collection.name}
        intro={collection.tagline}
        image={collection.image}
      />

      {collection.story && (
        <section className="container-page py-20 lg:py-28">
          <p className="max-w-4xl text-2xl leading-snug sm:text-3xl">
            {collection.story}
          </p>
        </section>
      )}

      <section className="container-page space-y-20 lg:space-y-32">
        {looks.map((look, i) => (
          <article key={look.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <Link
              href={`/produits/${look.item.slug}`}
              className={`group relative aspect-[4/5] overflow-hidden bg-mist md:col-span-7 ${
                i % 2 ? "md:order-2 md:col-start-6" : ""
              }`}
            >
              <Image
                src={look.item.images[0]}
                alt={look.item.name}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </Link>
            <div
              className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1 md:row-start-1" : ""}`}
            >
              <h2 className="font-display text-5xl uppercase leading-[0.9] sm:text-6xl">{look.title}</h2>
              {look.phrase && <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">{look.phrase}</p>}
              <div className="mt-8 border-t border-line pt-5">
                <p className="text-sm text-muted">{look.item.subCategory}</p>
                <p className="mt-1 font-display text-2xl">{look.item.name}</p>
                <p className="mt-1 text-sm font-semibold">
                  {fromPrice(look.item) && <span className="font-normal text-muted">À partir de </span>}
                  {formatPrice(look.item.price)}
                </p>
              </div>
              <Link href={`/produits/${look.item.slug}`} className="btn-dark mt-6">
                Voir l’article
              </Link>
            </div>
          </article>
        ))}
      </section>

      {others.length > 0 && (
        <section className="container-page pt-24 lg:pt-32">
          <h2 className="mb-6 font-display text-4xl sm:text-5xl">Les autres collections</h2>
          <CollectionIndex collections={others} />
        </section>
      )}
    </>
  );
}
