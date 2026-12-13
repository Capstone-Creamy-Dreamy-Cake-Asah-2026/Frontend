function Social({ href, label, children }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Buka ${label} di ${href.includes('instagram') ? 'Instagram' : 'TikTok'}`}
        className="flex w-fit items-center gap-4 rounded-full transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="grid size-10 place-items-center rounded-full bg-surface text-primary">{children}</span>
        <span className="underline-offset-4 hover:underline">{label}</span>
      </a>
    </li>
  )
}

export default function Footer() {
  const address =
    'Komplek Taman Cileunyi Blok bla bla bla No bla bla, Kec. Cileunyi, Kab. Bandung, Jawa Barat'

  return (
    <footer className="bg-accent text-white">
      <div className="container-page pt-10 pb-6">
        <div className="grid gap-8 md:grid-cols-3 md:gap-10 lg:px-10">
          <div>
            <h2 className="mb-3 text-lg font-bold">Social Media:</h2>
            <ul className="space-y-2">
              <Social href="https://www.instagram.com/creamydreamy_cake/" label="@creamydreamy_cake">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="6" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </Social>
              <Social href="https://www.tiktok.com/@korean.cake.bandung" label="@korean.cake.bandung">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M16.1 4.64a5 5 0 0 1-2.38-3.23V.63h-3.26v12.45a2.73 2.73 0 1 1-2.72-2.36c.28 0 .56.04.83.13V7.58a6 6 0 0 0-6.7 5.75 6.1 6.1 0 0 0 2.61 5.05 5.9 5.9 0 0 0 3.3 1c3.3 0 5.9-2.65 5.9-5.88V6.89a7.6 7.6 0 0 0 4.44 1.44V5.13a4.5 4.5 0 0 1-2.02-.49Z" />
                </svg>
              </Social>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-lg font-bold">Jam Operasional</h2>
            <p>Senin – Sabtu: 08.00 – 19.00 WIB<br />Minggu: 09.00 – 17.00 WIB</p>
          </div>
          <div>
            <h2 className="mb-3 text-lg font-bold">Studio & Dapur</h2>
            <a
              href={`https://maps.app.goo.gl/UJYDfT6xQKA6gMraA`}
              target="_blank"
              rel="noreferrer"
              aria-label="Buka alamat Studio & Dapur di Google Maps"
              className="block w-fit underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Komplek Taman Cileunyi Blok 2F 10 No.14,<br />
              Cileunyi Kulon, Kec. Cileunyi, Kab. Bandung,<br />
              Jawa Barat (40622) Indonesia.
            </a>
            <p className="mt-2">
              hello@creamydreamycake.com<br />
              <a
                href="https://wa.me/628978660472"
                target="_blank"
                rel="noreferrer"
                aria-label="Buka chat WhatsApp Creamy Dreamy Cake"
                className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                +62 897 866 0472
              </a>
            </p>
          </div>
        </div>
        <p className="mt-8 text-center text-xs">© 2026 Creamy Dreamy Cake Studio. Dibuat dengan penuh cinta & rasa manis.</p>
      </div>
    </footer>
  )
}
