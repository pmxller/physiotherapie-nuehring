const teamMembers = [
  {
    name: "Dr. Lisa Nühring",
    role: "Praxisinhaberin & Physiotherapeutin",
    desc: "Spezialisiert auf Manuelle Therapie und Sportphysiotherapie. Über 15 Jahre Berufserfahrung.",
    specialties: ["Manuelle Therapie", "Sportphysiotherapie", "CMD"],
  },
  {
    name: "Markus Weber",
    role: "Leitender Physiotherapeut",
    desc: "Experte für neurologische Physiotherapie und Bobath-Therapie. Bildet sich kontinuierlich weiter.",
    specialties: ["Bobath-Therapie", "Neurologie", "Lymphdrainage"],
  },
  {
    name: "Sarah Müller",
    role: "Physiotherapeutin",
    desc: "Schwerpunkt Krankengymnastik am Gerät und Sportrehabilitation. Begeisterte Sportlerin.",
    specialties: ["KG am Gerät", "Sportrehabilitation", "Prävention"],
  },
  {
    name: "Jan Hoffmann",
    role: "Physiotherapeut",
    desc: "Spezialisiert auf klassische Massage und Wärmetherapie. Einfühlsam und kompetent.",
    specialties: ["Massage", "Wärmetherapie", "Elektrotherapie"],
  },
];

export default function Team() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
            Unser <span className="text-secondary">Team</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Lernen Sie unser engagiertes Team kennen — qualifizierte
            Therapeuten, die sich mit Leidenschaft für Ihre Gesundheit
            einsetzen.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((m) => (
              <div
                key={m.name}
                className="bg-cream rounded-2xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 h-48 sm:h-auto bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary/30 text-sm">Foto</span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold">{m.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">
                    {m.role}
                  </p>
                  <p className="text-text-light text-sm mb-4">{m.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {m.specialties.map((s) => (
                      <span
                        key={s}
                        className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold">
              Unsere <span className="text-primary">Praxisphilosophie</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: "Ganzheitlich",
                desc: "Wir betrachten jeden Patienten als Ganzes und behandeln nicht nur Symptome.",
              },
              {
                title: "Evidenzbasiert",
                desc: "Unsere Therapien basieren auf aktuellen wissenschaftlichen Erkenntnissen.",
              },
              {
                title: "Patientenzentriert",
                desc: "Ihre Ziele und Bedürfnisse stehen im Mittelpunkt unserer Arbeit.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-text-light text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Werde Teil unseres{" "}
            <span className="text-secondary">Teams</span>
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Wir suchen motivierte Physiotherapeuten, die unser Team verstärken
            möchten.
          </p>
          <a
            href="/karriere"
            className="inline-block bg-secondary text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-secondary-light transition-colors"
          >
            Offene Stellen ansehen
          </a>
        </div>
      </section>
    </>
  );
}
