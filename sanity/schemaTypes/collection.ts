import { defineArrayMember, defineField, defineType } from "sanity";

// Collection par occasion (Tabaski, Mariage…) : une histoire et quelques tenues nommées.
export const collection = defineType({
  name: "collection",
  title: "Collection",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nom", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Adresse de la page",
      description: "Partie de l'adresse web, par exemple « tabaski ». Cliquer sur Générer.",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "tagline", title: "Phrase d'accroche", type: "string", validation: (r) => r.max(90) }),
    defineField({
      name: "story",
      title: "Histoire de la collection",
      description: "Deux ou trois phrases, affichées en grand sur la page de la collection.",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "image",
      title: "Photo principale",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "looks",
      title: "Tenues",
      description: "Chaque tenue renvoie vers un produit de la boutique.",
      type: "array",
      validation: (r) => r.min(1),
      of: [
        defineArrayMember({
          type: "object",
          name: "look",
          fields: [
            defineField({ name: "title", title: "Nom de la tenue", type: "string", validation: (r) => r.required() }),
            defineField({ name: "phrase", title: "Phrase", type: "string", validation: (r) => r.max(120) }),
            defineField({
              name: "product",
              title: "Produit",
              type: "reference",
              to: [{ type: "product" }],
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "title", subtitle: "product.name", media: "product.images.0" } },
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Ordre d'affichage",
      description: "Les plus petits nombres s'affichent en premier.",
      type: "number",
      initialValue: 10,
    }),
  ],
  orderings: [{ title: "Ordre d'affichage", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "tagline", media: "image" } },
});
