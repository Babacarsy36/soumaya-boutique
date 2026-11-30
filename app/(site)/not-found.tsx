import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <h1 className="font-display text-6xl uppercase leading-none">Page introuvable</h1>
      <p className="mt-4 max-w-md text-muted">L’article a peut-être été retiré de la boutique.</p>
      <Link href="/boutique" className="btn-dark mt-8">
        Retour à la boutique
      </Link>
    </div>
  );
}
