import type { Metadata } from "next";
import CollectionIndex from "@/components/CollectionIndex";
import PageHero from "@/components/PageHero";
import { getCollections } from "@/lib/collections";

export const metadata: Metadata = { title: "Collections" };

export default async function Collections() {
  const collections = await getCollections();
  return (
    <>
      <PageHero
        title="Collections par occasion"
        intro="Tabaski, mariage, baptême, Korité : nos idées de tenues, du tissu au parfum."
      />
      <div className="container-page py-16 lg:py-24">
        <CollectionIndex collections={collections} />
      </div>
    </>
  );
}
