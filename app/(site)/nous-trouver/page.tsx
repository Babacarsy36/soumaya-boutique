import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SHOP_CITY, SHOP_NAME, getSettings, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Nous trouver" };

export default async function NousTrouver() {
  const settings = await getSettings();
  const write = whatsappLink(settings.whatsapp, `Bonjour ${SHOP_NAME}, j'ai une question.`);

  return (
    <>
      <PageHero
        title={`Passez nous voir à ${SHOP_CITY}`}
        intro="Venez toucher les tissus et sentir les parfums, ou écrivez-nous sur WhatsApp."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={write} target="_blank" rel="noopener noreferrer" className="btn-order">
            Nous écrire sur WhatsApp
          </a>
          {settings.mapsUrl && (
            <a
              href={settings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline underline-offset-4"
            >
              Itinéraire Google Maps
            </a>
          )}
        </div>
      </PageHero>

      <div className="container-page">
        <section className="grid gap-12 py-16 md:grid-cols-2 lg:py-24">
          <div>
            <h2 className="label">Adresse</h2>
            <p className="mt-2 font-display text-4xl leading-none sm:text-5xl">{settings.address}</p>
            <a
              href={settings.mapsUrl ?? write}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-semibold underline underline-offset-4"
            >
              {settings.mapsUrl ? "Ouvrir l’itinéraire dans Google Maps" : "Demander l’adresse exacte sur WhatsApp"}
            </a>
          </div>
          <div>
            <h2 className="label">Horaires</h2>
            <dl className="mt-3 max-w-md">
              {settings.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-b border-line py-2.5">
                  <dt>{h.days}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="grid gap-10 border-t border-line pt-16 lg:grid-cols-3">
          <h2 className="font-display text-4xl sm:text-5xl">Questions fréquentes</h2>
          <div className="divide-y divide-line border-y border-line lg:col-span-2">
            {settings.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {item.question}
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xl transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
