import Image from "next/image";
import Link from "next/link";
import { fromPrice, type Product } from "@/lib/catalogue";
import { formatPrice } from "@/lib/format";

type Props = { product: Product; priority?: boolean };

// Photo à angle droit, seconde photo au survol, prix en FCFA bien lisible.
export default function ProductCard({ product, priority = false }: Props) {
  return (
    <Link href={`/produits/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {(product.isNew || !product.inStock) && (
          <span
            className={`absolute left-0 top-3 px-2.5 py-1 text-xs font-semibold ${
              product.inStock ? "bg-paper text-ink" : "bg-ink text-paper"
            }`}
          >
            {product.inStock ? "Nouveau" : "Épuisé"}
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-sm text-muted">{product.subCategory}</p>
        <h3 className="mt-0.5 font-display text-2xl leading-none underline-offset-4 group-hover:underline">{product.name}</h3>
        <p className="mt-1.5 font-semibold">
          {fromPrice(product) && <span className="font-normal text-muted">À partir de </span>}
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
