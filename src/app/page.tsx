import Link from "next/link";

const services = [
  {
    title: "Krankengymnastik",
    desc: "Individuelle Übungsprogramme zur Wiederherstellung und Verbesserung Ihrer Beweglichkeit.",
    icon: "🏃",
  },
  {
    title: "Manuelle Therapie",
    desc: "Gezielte Handgriffe zur Mobilisation von Gelenken und Lösung von Blockaden.",
    icon: "🤲",
  },
  {
    title: "Massage",
    desc: "Entspannende und therapeutische Massagen für Ihr körperliches Wohlbefinden.",
    icon: "💆",
  },
  {
    title: "Lymphdrainage",
    desc: "Sanfte Entstauungstherapie zur Förderung des Lymphabflusses.",
    icon: "💧",
  },
];

const benefits = [
  {
    title: "Erfahrenes Team",
    desc: "Qualifizierte Therapeuten mit jahrelanger Erfahrung",
  },
  {
    title: "Moderne Ausstattung",
    desc: "Zeitgemäße Behandlungsräume und Geräte",
  },
  {
    title: "Individuelle Betreuung",
    desc: "Persönliche Therapiepläne für jeden Patienten",
  },
  {
    title: "Zentrale Lage",
    desc: "Gut erreichbar mit öffentlichen Verkehrsmitteln",
  },
];

const testimonials = [
  {
    name: "Maria S.",
    text: "Nach meiner Knie-OP hat mir das Team von Physiotherapie Nühring hervorragend geholfen. Sehr professionell und einfühlsam!",
    rating: 5,
  },
  {
    name: "Thomas K.",
    text: "Endlich schmerzfrei nach jahrelangen Rückenproblemen. Die manuelle Therapie hier ist erstklassig.",
    rating: 5,
  },
  {
    name: "Anna L.",
    text: "Tolle Praxis mit einem wunderbaren Team. Fühle mich hier bestens aufgehoben und betreut.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-primary-light opacity-90" />
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[url('/images/hero-placeholder.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Bereit für Ihre Gesundheit &{" "}
              <span className="text-secondary">Lebensqualität?</span>
            </h1>
            <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-lg">
              Willkommen bei Physiotherapie Nühring. Wir bieten Ihnen
              professionelle Behandlungen für ein schmerzfreies und aktives
              Leben.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kontakt"
                className="bg-secondary text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-secondary-light transition-colors"
              >
                Termin vereinbaren
              </Link>
              <Link
                href="/leistungen"
                className="border-2 border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Unsere Leistungen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary">
              Vorteile der{" "}
              <span className="text-secondary-dark">Physiotherapie Praxis</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-6 h-6 bg-primary rounded-full" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{b.title}</h3>
                <p className="text-text-light text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Bereit für Ihre Rückkehr zur{" "}
            <span className="text-secondary">Schmerzfreiheit?</span>
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Vereinbaren Sie noch heute einen Termin und lassen Sie sich von
            unserem erfahrenen Team beraten.
          </p>
          <Link
            href="/kontakt"
            className="inline-block bg-secondary text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-secondary-light transition-colors"
          >
            Jetzt Termin vereinbaren
          </Link>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">
              Unsere Leistungen
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              Umfassende Physiotherapie{" "}
              <span className="text-primary">Leistungen</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-cream rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-text-light text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/leistungen"
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
            >
              Alle Leistungen ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              Was unsere{" "}
              <span className="text-primary">Patienten sagen</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-text-light text-sm mb-4 leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="font-semibold text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-light rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="font-heading text-3xl font-bold text-primary-dark mb-4">
                Kontaktieren Sie uns
              </h2>
              <p className="text-text-light mb-6">
                Haben Sie Fragen oder möchten Sie einen Termin vereinbaren? Wir
                freuen uns auf Ihre Nachricht.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/kontakt"
                  className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
                >
                  Zum Kontaktformular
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
              <span className="text-primary/40 text-sm">Praxis-Bild</span>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              Unser <span className="text-primary">Standort</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-gray-200 rounded-2xl h-80 flex items-center justify-center">
              <span className="text-gray-400">Karte / Google Maps</span>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">
                So finden Sie uns
              </h3>
              <div className="space-y-4 text-text-light">
                <div>
                  <p className="font-semibold text-text">Adresse</p>
                  <p>Musterstraße 42, 10115 Berlin</p>
                </div>
                <div>
                  <p className="font-semibold text-text">Öffnungszeiten</p>
                  <p>Mo – Fr: 08:00 – 19:00 Uhr</p>
                  <p>Sa: 09:00 – 14:00 Uhr</p>
                </div>
                <div>
                  <p className="font-semibold text-text">Anfahrt</p>
                  <p>U-Bahn: Linie U2, Haltestelle Musterplatz</p>
                  <p>Bus: Linie 142, Haltestelle Musterstraße</p>
                  <p>Parkplätze im Hof verfügbar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
