// Bandeau promo en haut de toutes les pages, réglé dans l'admin (« Infos boutique » › Page d'accueil).
// Il disparaît tout seul après la date de fin.

export default function PromoBar({ text, until }: { text?: string; until?: string }) {
  // Dakar est à l'heure UTC toute l'année.
  if (!text || (until && until < new Date().toISOString().slice(0, 10))) return null;
  return (
    <p role="note" className="bg-accent px-4 py-2 text-center text-sm font-semibold text-white">
      {text}
    </p>
  );
}
