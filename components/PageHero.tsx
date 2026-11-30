// En-tête des pages intérieures : bandeau indigo, photo ou motif wax, liseré de wax en bas.
import Image from "next/image";
import { WaxBand, WaxPattern } from "@/components/patterns";

type Props = {
  title: React.ReactNode;
  intro?: string;
  image?: string;
  children?: React.ReactNode;
};

export default function PageHero({ title, intro, image, children }: Props) {
  return (
    <header className="relative overflow-hidden bg-ink text-paper">
      {image ? (
        <div className="absolute inset-0">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        </div>
      ) : (
        <div className="absolute inset-y-0 right-0 w-full opacity-40 [mask-image:linear-gradient(90deg,transparent_10%,#000_75%)] md:w-2/3">
          <WaxPattern id="page-hero-wax" scale={0.7} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
      <div className="container-page relative py-16 md:py-24">
        <h1 className="max-w-3xl font-display text-6xl uppercase leading-[0.9] sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-xl text-paper/75">
            {intro}
          </p>
        )}
        {children && (
          <div className="mt-8">
            {children}
          </div>
        )}
      </div>
      <WaxBand id="page-hero-band" className="relative h-5" />
    </header>
  );
}
