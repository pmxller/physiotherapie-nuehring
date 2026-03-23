import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <span className="font-heading text-xl font-bold">
                  Physiotherapie
                </span>
                <span className="block text-sm -mt-1 text-white/80">
                  Nühring
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Ihre Praxis für ganzheitliche Physiotherapie. Wir begleiten Sie
              auf dem Weg zu mehr Gesundheit und Wohlbefinden.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Startseite
                </Link>
              </li>
              <li>
                <Link
                  href="/leistungen"
                  className="hover:text-white transition-colors"
                >
                  Leistungen
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="hover:text-white transition-colors"
                >
                  Unser Team
                </Link>
              </li>
              <li>
                <Link
                  href="/karriere"
                  className="hover:text-white transition-colors"
                >
                  Karriere
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="hover:text-white transition-colors"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Musterstraße 42</li>
              <li>10115 Berlin</li>
              <li>
                <a
                  href="tel:+4930123456789"
                  className="hover:text-white transition-colors"
                >
                  030 / 123 456 789
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@physiotherapie-nuehring.de"
                  className="hover:text-white transition-colors"
                >
                  info@physiotherapie-nuehring.de
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Öffnungszeiten</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Mo – Fr: 08:00 – 19:00</li>
              <li>Sa: 09:00 – 14:00</li>
              <li>So: Geschlossen</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>
            &copy; {new Date().getFullYear()} Physiotherapie Nühring. Alle
            Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link
              href="/impressum"
              className="hover:text-white transition-colors"
            >
              Impressum
            </Link>
            <Link
              href="/datenschutz"
              className="hover:text-white transition-colors"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
