"use client";

import { useState } from "react";

export default function Kontakt() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
            Kontakt <span className="text-secondary">aufnehmen</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Wir freuen uns auf Ihre Nachricht. Vereinbaren Sie einen Termin
            oder stellen Sie uns Ihre Fragen.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">
                Schreiben Sie uns
              </h2>
              {submitted ? (
                <div className="bg-primary/10 rounded-2xl p-8 text-center">
                  <p className="text-primary font-semibold text-lg mb-2">
                    Vielen Dank!
                  </p>
                  <p className="text-text-light">
                    Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns
                    schnellstmöglich bei Ihnen.
                  </p>
                </div>
              ) : (
                <form
                  action="https://formspree.io/f/YOUR_FORM_ID"
                  method="POST"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Vorname *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Nachname *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Betreff
                    </label>
                    <select
                      name="subject"
                      className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none"
                    >
                      <option>Terminanfrage</option>
                      <option>Allgemeine Anfrage</option>
                      <option>Bewerbung</option>
                      <option>Sonstiges</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Nachricht *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 bg-cream rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
                  >
                    Nachricht senden
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">
                Kontaktdaten
              </h2>
              <div className="space-y-6">
                <div className="bg-cream rounded-2xl p-6">
                  <h3 className="font-semibold mb-2">Adresse</h3>
                  <p className="text-text-light text-sm">
                    Musterstraße 42
                    <br />
                    10115 Berlin
                  </p>
                </div>
                <div className="bg-cream rounded-2xl p-6">
                  <h3 className="font-semibold mb-2">Telefon & E-Mail</h3>
                  <p className="text-text-light text-sm">
                    <a
                      href="tel:+4930123456789"
                      className="hover:text-primary transition-colors"
                    >
                      030 / 123 456 789
                    </a>
                    <br />
                    <a
                      href="mailto:info@physiotherapie-nuehring.de"
                      className="hover:text-primary transition-colors"
                    >
                      info@physiotherapie-nuehring.de
                    </a>
                  </p>
                </div>
                <div className="bg-cream rounded-2xl p-6">
                  <h3 className="font-semibold mb-2">Öffnungszeiten</h3>
                  <div className="text-text-light text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>Montag – Freitag</span>
                      <span>08:00 – 19:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Samstag</span>
                      <span>09:00 – 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sonntag</span>
                      <span>Geschlossen</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-6 bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                <span className="text-gray-400">Google Maps</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
