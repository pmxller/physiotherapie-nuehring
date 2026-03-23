import Link from "next/link";

const allServices = [
  {
    title: "Krankengymnastik",
    desc: "Aktive und passive Behandlungsformen zur Wiederherstellung, Erhaltung und Förderung der Gesundheit. Individuell abgestimmte Übungsprogramme für Ihre Bedürfnisse.",
    icon: "🏃",
  },
  {
    title: "Manuelle Therapie",
    desc: "Spezielle Handgrifftechniken zur Untersuchung und Behandlung von Funktionsstörungen des Bewegungsapparates. Gelenkmobilisation und Weichteilbehandlung.",
    icon: "🤲",
  },
  {
    title: "Klassische Massage",
    desc: "Therapeutische Massagen zur Lockerung verspannter Muskulatur, Förderung der Durchblutung und Schmerzlinderung.",
    icon: "💆",
  },
  {
    title: "Manuelle Lymphdrainage",
    desc: "Sanfte, rhythmische Massagetechnik zur Förderung des Lymphabflusses. Besonders wirksam bei Schwellungen und nach Operationen.",
    icon: "💧",
  },
  {
    title: "Krankengymnastik am Gerät",
    desc: "Gezieltes Training an medizinischen Geräten zur Verbesserung von Kraft, Ausdauer, Koordination und Beweglichkeit.",
    icon: "🏋️",
  },
  {
    title: "Bobath-Therapie",
    desc: "Spezielles Behandlungskonzept für neurologische Erkrankungen wie Schlaganfall, Multiple Sklerose oder Parkinson.",
    icon: "🧠",
  },
  {
    title: "Elektrotherapie",
    desc: "Anwendung elektrischer Ströme zur Schmerzlinderung, Muskelstimulation und Förderung der Wundheilung.",
    icon: "⚡",
  },
  {
    title: "Wärme- & Kältetherapie",
    desc: "Fango, Heißluft und Kryotherapie zur unterstützenden Behandlung bei verschiedenen Beschwerden.",
    icon: "🌡️",
  },
  {
    title: "Kiefergelenksbehandlung (CMD)",
    desc: "Spezialisierte Behandlung von Funktionsstörungen des Kiefergelenks und der Kaumuskulatur.",
    icon: "😊",
  },
  {
    title: "Sportphysiotherapie",
    desc: "Prävention und Rehabilitation von Sportverletzungen. Betreuung von Freizeitsportlern bis Profis.",
    icon: "⚽",
  },
  {
    title: "Atemtherapie",
    desc: "Techniken zur Verbesserung der Atemfunktion. Besonders hilfreich bei Asthma, COPD und nach COVID-Erkrankungen.",
    icon: "🌬️",
  },
  {
    title: "Hausbesuche",
    desc: "Mobile Physiotherapie bei Ihnen zu Hause. Für Patienten, die die Praxis nicht selbstständig aufsuchen können.",
    icon: "🏠",
  },
];

export default function Leistungen() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
            Unsere <span className="text-secondary">Leistungen</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Wir bieten Ihnen ein breites Spektrum an physiotherapeutischen
            Behandlungen — individuell abgestimmt auf Ihre Bedürfnisse.
          </p>
        </div>
      </section>

      {/* Body Map Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold">
              Wir <span className="text-primary">behandeln</span> Sie
              ganzheitlich
            </h2>
            <p className="text-text-light mt-2">
              Von Kopf bis Fuß — unsere Therapien decken den gesamten
              Bewegungsapparat ab.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-96 bg-white rounded-3xl shadow-sm flex items-center justify-center">
              <span className="text-gray-300 text-sm">
                Anatomie-Illustration
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((s) => (
              <div
                key={s.title}
                className="bg-cream rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-dark mb-4">
            Termin vereinbaren
          </h2>
          <p className="text-text-light mb-8 max-w-xl mx-auto">
            Sie möchten einen Termin vereinbaren oder haben Fragen zu unseren
            Leistungen? Kontaktieren Sie uns gerne.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/kontakt"
              className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
            >
              Jetzt Termin buchen
            </Link>
            <a
              href="tel:+4930123456789"
              className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              030 / 123 456 789
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
