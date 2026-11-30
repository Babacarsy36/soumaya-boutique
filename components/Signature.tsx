// La phrase en wolof réglée dans l'admin, posée simplement entre deux sections.
export default function Signature({ wolof, meaning }: { wolof: string; meaning: string }) {
  return (
    <section className="container-page py-20 lg:py-28">
      <p lang="wo" className="font-display text-7xl uppercase leading-[0.85] sm:text-9xl">
        {wolof}
      </p>
      <p className="mt-4 text-lg text-muted">{meaning}, en wolof.</p>
    </section>
  );
}
