import Image from "next/image";
import Link from "next/link";
import CollectionIndex from "@/components/CollectionIndex";
import ProductCard from "@/components/ProductCard";
import Signature from "@/components/Signature";
import { getCollections } from "@/lib/collections";
import WaxDive from "@/components/WaxDive";
import FacadeScroll from "@/components/FacadeScroll";
import { getCategories, getProduct, getProducts } from "@/lib/catalogue";
import { SHOP_NAME, getSettings, whatsappLink } from "@/lib/site";

const promises = [
  { title: "Commande sur WhatsApp", text: "Choisissez vos articles, envoyez la liste, on vous répond vite." },
  { title: "Livraison au Sénégal", text: "Dakar en 24 h, les régions sous 48 à 72 h." },
  { title: "Wave & Orange Money", text: "Payez comme vous préférez, à la livraison ou à l'avance." },
];

export default async function Home() {
  const [settings, categories, featuredAll, newestAll, collections] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ featured: true }),
    getProducts({ isNew: true }),
    getCollections(),
  ]);
  const featured = featuredAll.slice(0, 4);
  const newest = newestAll.slice(0, 3);
  const spotlight = (settings.spotlight && (await getProduct(settings.spotlight))) || featured[0];
  const heroImage = settings.heroImage ?? spotlight?.images[0] ?? categories[0]?.image;
  const storyImage = categories.at(-1)?.image;
  const fabricImage = categories.find((c) => c.slug === "tissus")?.image ?? heroImage;
  const ask = (message: string) => whatsappLink(settings.whatsapp, `Bonjour ${SHOP_NAME}, ${message}`);

  return (
    <>
      <FacadeScroll />
      <WaxDive photo={fabricImage} />

      {/* Ouverture */}
      <section className="container-page grid gap-10 pb-16 pt-16 md:grid-cols-12 md:items-center md:pt-24 lg:pb-24">
        <div className="md:col-span-5">
          <h2 className="font-display text-5xl leading-[0.95] sm:text-6xl">
            Choisissez en ligne, commandez sur WhatsApp
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">{settings.heroText}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/boutique" className="btn-dark">
              Voir la boutique
            </Link>
            <a
              href={ask("je voudrais des conseils.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline underline-offset-4 hover:text-accent"
            >
              Demander conseil sur WhatsApp
            </a>
          </div>
        </div>
        <div className="relative md:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden bg-mist sm:aspect-[5/4] md:aspect-[4/5] lg:aspect-[5/4]">
            {heroImage && (
              <Image src={heroImage} alt="" fill priority sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            )}
          </div>
          {spotlight && (
            <p className="mt-3 text-sm text-muted">
              À la une :{" "}
              <Link href={`/produits/${spotlight.slug}`} className="font-semibold text-ink underline underline-offset-4">
                {spotlight.name}
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* Promesses */}
      <section className="bg-ink text-paper">
        <dl className="container-page grid gap-x-10 gap-y-4 py-6 text-sm md:grid-cols-[auto_1fr]">
          {promises.map((p) => (
            <div key={p.title} className="contents">
              <dt className="font-semibold">{p.title}</dt>
              <dd className="text-paper/75">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Collections */}
      <section className="container-page pt-20 lg:pt-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl sm:text-5xl">Collections par occasion</h2>
          <Link href="/collections" className="hidden text-sm font-semibold underline underline-offset-4 sm:block">
            Toutes les collections
          </Link>
        </div>
        <CollectionIndex collections={collections} />
      </section>

      <Signature wolof={settings.wolof} meaning={settings.wolofMeaning} />

      {/* Univers */}
      <section className="container-page py-20 lg:py-28">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl sm:text-5xl">Nos rayons</h2>
          <Link href="/boutique" className="hidden text-sm font-semibold underline underline-offset-4 sm:block">
            Tout voir
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/boutique?categorie=${c.slug}`}
              className={`group relative overflow-hidden bg-mist ${i === 0 ? "col-span-2 aspect-[16/10] lg:col-span-1 lg:aspect-[3/4]" : "aspect-[3/4]"}`}
            >
              {c.image && (
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-6">
                <h3 className="font-display text-2xl sm:text-3xl">{c.name}</h3>
                <p className="mt-1 hidden text-sm text-paper/80 sm:block">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Incontournables */}
      <section className="bg-mist/60 py-20 lg:py-28">
        <div className="container-page">
          <h2 className="font-display text-4xl sm:text-5xl">Les plus demandés</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="mt-12">
            <Link href="/boutique" className="btn-dark">
              Voir toute la collection
            </Link>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="container-page grid gap-10 py-20 md:grid-cols-2 md:items-center lg:py-28">
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          {storyImage && (
            <Image src={storyImage} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          )}
        </div>
        <div className="md:pl-8">
          <h2 className="font-display text-4xl leading-none sm:text-5xl">
            Une boutique de quartier devenue une adresse de confiance.
          </h2>
          <p className="mt-6 leading-relaxed text-muted">
            Chez Soumaya, chaque tissu est touché, chaque parfum senti avant d’entrer en boutique.
            Nous choisissons des pièces qui tiennent leurs promesses, pour les baptêmes, les mariages,
            la Tabaski et tous les jours qui comptent.
          </p>
          <Link href="/notre-histoire" className="btn-outline mt-8">
            Lire notre histoire
          </Link>
        </div>
      </section>

      {/* Nouveautés */}
      {newest.length > 0 && (
        <section className="container-page pb-4">
          <div className="flex items-end justify-between gap-6 border-t border-line pt-16">
            <h2 className="font-display text-4xl sm:text-5xl">Nouveautés</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {newest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Appel WhatsApp */}
      <section className="container-page pt-20">
        <div className="grid gap-8 border-t border-line pt-14 md:grid-cols-12 md:items-end">
          <h2 className="font-display text-4xl leading-none sm:text-5xl md:col-span-7">
            Envoyez-nous une photo de la tenue que vous imaginez, on vous aide à choisir le tissu.
          </h2>
          <div className="md:col-span-5">
            <a
              href={ask("j'aimerais un conseil pour une tenue.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-order"
            >
              Envoyer une photo sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
