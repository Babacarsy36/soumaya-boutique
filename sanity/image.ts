import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId: projectId || "missing", dataset });

// Une image ajoutée dans le back-office sans photo envoyée n'a pas d'asset : on l'ignore au lieu de casser la page.
export function imageUrl(source: SanityImageSource | null | undefined, width = 1600) {
  if (!source || (typeof source === "object" && "_type" in source && source._type === "image" && !("asset" in source && source.asset))) {
    return undefined;
  }
  return builder.image(source).width(width).fit("max").auto("format").url();
}
