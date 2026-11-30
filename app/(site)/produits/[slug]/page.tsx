import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import AddToOrder from "@/components/AddToOrder";
import { getCategory, getProduct, getProducts, getRelated } from "@/lib/catalogue";

type Props = { params: Promise<{ slug: string }> };

const services = [
  { title: "Livraison", text: "Dakar en 24 h, régions sous 48 à 72 h" },
  { title: "Paiement", text: "Wave, Orange Money ou espèces" },
  { title: "Retrait", text: "Possible en boutique" },
];

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const [category, related] = await Promise.all([getCategory(product.category), getRelated(product)]);

  return (
    <div className="container-page pt-6 md:pt-10">
      <nav aria-label="Fil d’Ariane" className="text-sm text-muted">
        <Link href="/boutique" className="hover:text-ink">
          Boutique
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/boutique?categorie=${product.category}`} className="hover:text-ink">
          {category?.name}
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} alt={product.name} />
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-muted">{product.subCategory}</p>
            <h1 className="mt-1 font-display text-5xl uppercase leading-[0.9] sm:text-6xl">
              {product.name}
            </h1>
            <div>
              <p className="mt-6 leading-relaxed text-muted">{product.description}</p>
              <AddToOrder product={product} />
            </div>

            <dl className="mt-10 border-t border-line text-sm">
              {services.map((s) => (
                <div key={s.title} className="flex justify-between gap-6 border-b border-line py-3">
                  <dt className="font-semibold">{s.title}</dt>
                  <dd className="text-right text-muted">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-line pt-14">
          <h2 className="font-display text-4xl sm:text-5xl">Dans le même rayon</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
