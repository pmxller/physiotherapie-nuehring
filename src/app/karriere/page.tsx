import Link from "next/link";

const perks = [
  {
    title: "Flexibles Arbeiten",
    desc: "Flexible Arbeitszeiten und Work-Life-Balance",
  },
  {
    title: "Fortbildungen",
    desc: "Regelmäßige Weiterbildungen auf unsere Kosten",
  },
  { title: "Modernes Umfeld", desc: "Neue Geräte und angenehme Praxisräume" },
  { title: "Teamgeist", desc: "Kollegiales Miteinander und flache Hierarchien" },
  {
    title: "Faire Vergütung",
    desc: "Überdurchschnittliches Gehalt und Zusatzleistungen",
  },
  {
    title: "Zentrale Lage",
    desc: "Gut erreichbar mit ÖPNV, Zuschuss zum Jobticket",
  },
];

const openPositions = [
  {
    title: "Physiotherapeut/in (m/w/d)",
    type: "Vollzeit / Teilzeit",
    desc: "Wir suchen eine/n engagierte/n Physiotherapeut/in zur Verstärkung unseres Teams. Berufsanfänger und erfahrene Therapeuten gleichermaßen willkommen.",
  },
  {
    title: "Praxismanager/in (m/w/d)",
    type: "Teilzeit",
    desc: "Für unsere Rezeption und Praxisorganisation suchen wir Unterstützung. Erfahrung im Gesundheitswesen von Vorteil.",
  },
];

export default function Karriere() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
            Deine Karriere{" "}
            <span className="text-secondary">bei uns</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Werde Teil unseres wachsenden Teams und gestalte die Zukunft der
            Physiotherapie mit uns.
          </p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold">
              Was wir Dir <span className="text-primary">bieten</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p) => (
              <div
                key={p.title}
                className="bg-cream rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-text-light text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold">
              Aktuelle <span className="text-primary">Stellenangebote</span>
            </h2>
          </div>
          <div className="space-y-6 max-w-3xl mx-auto">
            {openPositions.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <span className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">
                    {p.type}
                  </span>
                </div>
                <p className="text-text-light text-sm mb-4">{p.desc}</p>
                <Link
                  href="/kontakt"
                  className="text-primary font-medium text-sm hover:underline"
                >
                  Jetzt bewerben →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-16 bg-secondary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="font-heading text-3xl font-bold text-primary-dark mb-4">
                Werde Teil des Teams
              </h2>
              <p className="text-text-light mb-6">
                Schick uns deine Bewerbung oder ruf uns einfach an. Wir freuen
                uns, dich kennenzulernen!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/kontakt"
                  className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
                >
                  Bewerbung senden
                </Link>
                <a
                  href="tel:+4930123456789"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
                >
                  Anrufen
                </a>
              </div>
            </div>
            <div className="w-full md:w-80 h-48 bg-primary/10 rounded-2xl flex items-center justify-center">
              <span className="text-primary/30 text-sm">Team-Bild</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
