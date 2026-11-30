import Link from "next/link";
import { WaxBand } from "@/components/patterns";
import { getCategories } from "@/lib/catalogue";
import { getCollections } from "@/lib/collections";
import { SHOP_NAME, getSettings, whatsappLink } from "@/lib/site";

// 221771234567 → +221 77 123 45 67
const phone = (digits: string) =>
  digits.startsWith("221") && digits.length === 12
    ? `+221 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10)}`
    : `+${digits}`;

export default async function Footer() {
  const [categories, collections, settings] = await Promise.all([getCategories(), getCollections(), getSettings()]);
  const maps =
    settings.mapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.address}, Sénégal`)}`;

  // Les moyens de nous joindre, tous cliquables.
  const contacts = [
    {
      label: "WhatsApp",
      value: settings.whatsapp ? phone(settings.whatsapp) : "Écrire un message",
      href: whatsappLink(settings.whatsapp, `Bonjour ${SHOP_NAME}, j'ai une question.`),
    },
    ...(settings.whatsapp ? [{ label: "Nous appeler", value: phone(settings.whatsapp), href: `tel:+${settings.whatsapp}` }] : []),
    { label: "Nous trouver", value: settings.address, href: maps },
    ...(settings.instagram ? [{ label: "Instagram", value: "Voir nos photos", href: settings.instagram }] : []),
    ...(settings.tiktok ? [{ label: "TikTok", value: "Voir nos vidéos", href: settings.tiktok }] : []),
  ];

  return (
    <footer className="mt-24 overflow-hidden bg-ink text-paper/80">
      <WaxBand id="footer-band" className="h-4" />

      <ul className="container-page grid gap-px border-b border-paper/10 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              target={c.href.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-7 sm:pr-10"
            >
              <span>
                <span className="block text-sm text-paper/60">{c.label}</span>
                <span className="mt-1 block font-display text-3xl text-paper underline-offset-4 group-hover:underline">
                  {c.value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="container-page grid gap-12 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="max-w-sm text-sm leading-relaxed">
            Tissus, parfums et accessoires choisis avec soin à Dakar. Commandez sur WhatsApp, nous livrons partout au
            Sénégal.
          </p>
          <dl className="mt-6 space-y-1 text-sm">
            {settings.hours.map((h) => (
              <div key={h.days} className="flex max-w-xs justify-between gap-6">
                <dt>{h.days}</dt>
                <dd className="text-paper">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="font-semibold text-paper">Collections</p>
          <ul className="mt-4 space-y-2 text-sm">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="hover:text-paper">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-paper">Rayons</p>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/boutique?categorie=${c.slug}`} className="hover:text-paper">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page flex flex-wrap justify-between gap-2 py-6 text-xs text-paper/50">
          <p>
            © {new Date().getFullYear()} {SHOP_NAME}. Tous droits réservés.
          </p>
          <p>Paiement Wave, Orange Money ou espèces à la livraison</p>
        </div>
      </div>
    </footer>
  );
}
