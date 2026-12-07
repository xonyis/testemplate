const offers = [
  {
    title: "Maisons",
    text: "Pièces de vie, chambres et cuisines pensées pour le quotidien, avec peu de gestes et des matières qui vieillissent bien.",
  },
  {
    title: "Lieux de travail",
    text: "Bureaux et ateliers plus calmes : lumière, acoustique et circulation, sans surcharge visuelle.",
  },
  {
    title: "Matières",
    text: "Un choix restreint de bois, enduits et textiles, réuni en une palette claire avant le chantier.",
  },
];

const steps = [
  { n: "01", title: "Visite", text: "On regarde le lieu, la lumière et ce que vous voulez garder." },
  { n: "02", title: "Esquisse", text: "Un plan simple, trois vues et une liste de matières." },
  { n: "03", title: "Suivi", text: "On reste présents jusqu'à la pose, sans couche de gestion en plus." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b border-line/80 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <a href="#accueil" className="font-serif text-xl tracking-tight">
            Atelier Nord
          </a>
          <nav className="flex items-center gap-6 text-sm text-muted">
            <a className="hover:text-foreground" href="#offre">
              Offre
            </a>
            <a className="hover:text-foreground" href="#methode">
              Méthode
            </a>
            <a
              className="rounded-full bg-accent px-4 py-2 text-sm text-[#f6f3ee] hover:bg-[#173c2d]"
              href="#contact"
            >
              Écrire
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section id="accueil" className="mx-auto w-full max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Studio d&apos;intérieur · Lyon</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Des intérieurs calmes, dessinés et inspirés pour rester.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Nous accompagnons maisons et lieux de travail, du premier croquis jusqu&apos;à la dernière matière.
            Une équipe petite, des projets suivis de près.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#offre"
              className="rounded-full bg-accent px-5 py-3 text-sm text-[#f6f3ee] hover:bg-[#173c2d]"
            >
              Voir l&apos;offre
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-5 py-3 text-sm hover:border-foreground"
            >
              Prendre contact
            </a>
          </div>
        </section>

        <section id="offre" className="border-t border-line">
          <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.title}>
                <h2 className="font-serif text-3xl">{offer.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{offer.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="methode" className="border-t border-line bg-[#ebe4d8]">
          <div className="mx-auto w-full max-w-5xl px-6 py-16">
            <h2 className="font-serif text-4xl">Trois étapes, rien de plus.</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n}>
                  <p className="text-xs tracking-[0.18em] text-muted">{step.n}</p>
                  <h3 className="mt-2 font-serif text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="border-t border-line">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl">Un lieu à regarder ?</h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                Écrivez-nous quelques lignes sur le lieu et le calendrier. On répond sous deux jours.
              </p>
            </div>
            <a
              href="mailto:bonjour@ateliernord.fr"
              className="shrink-0 rounded-full bg-foreground px-5 py-3 text-sm text-background hover:bg-accent"
            >
              bonjour@ateliernord.fr
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 text-xs text-muted">
          <p>Atelier Nord</p>
          <p>Lyon · 2026</p>
        </div>
      </footer>
    </div>
  );
}
