// Collections par occasion : Sanity quand il en contient, sinon celles de lib/fallback.ts.
import { cache } from "react";
import { sanityFetch } from "@/sanity/client";
import { imageUrl } from "@/sanity/image";
import { getProduct, type Product } from "./catalogue";
import { fallbackCollections } from "./fallback";

export type Look = { title: string; phrase: string; product: string };

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  story: string;
  image: string;
  looks: Look[];
};

type CollectionDoc = {
  slug: string;
  name: string;
  tagline?: string;
  story?: string;
  image?: object;
  looks?: { title?: string; phrase?: string; product?: string }[];
};

const collectionsQuery = `*[_type == "collection" && defined(slug.current)] | order(order asc, name asc) {
  "slug": slug.current, name, tagline, story, image,
  looks[] { title, phrase, "product": product->slug.current }
}`;

export const getCollections = cache(async (): Promise<Collection[]> => {
  const docs = await sanityFetch<CollectionDoc[]>(collectionsQuery);
  if (!docs?.length) return fallbackCollections;
  return docs.map((d) => ({
    slug: d.slug,
    name: d.name,
    tagline: d.tagline ?? "",
    story: d.story ?? "",
    image: imageUrl(d.image, 2000) ?? "",
    looks: (d.looks ?? [])
      .filter((l): l is Look => Boolean(l.title && l.product))
      .map((l) => ({ title: l.title, phrase: l.phrase ?? "", product: l.product })),
  }));
});

export async function getCollection(slug: string) {
  return (await getCollections()).find((c) => c.slug === slug);
}

// Les tenues avec leur produit ; une tenue dont le produit a disparu est ignorée.
export async function getLooks(collection: Collection) {
  const looks = await Promise.all(
    collection.looks.map(async (look) => ({ ...look, item: await getProduct(look.product) })),
  );
  return looks.filter((l): l is Look & { item: Product } => Boolean(l.item));
}
