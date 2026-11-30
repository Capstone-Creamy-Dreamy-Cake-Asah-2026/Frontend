export default function Footer() {
  return (
    <footer className="bg-[#D94F5C] text-white py-10 md:py-14 px-5 md:px-[120px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pb-8">
          {/* Column 1: Social Media */}
          <div>
            <h3 className="font-bold text-[15px] mb-4">Social Media</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:opacity-90 transition-opacity w-fit"
              >
                <span className="w-[40px] h-[40px] rounded-full bg-[#FFE9E9] text-[#7E2F36] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span className="text-[14px] font-medium">@creamydreamy</span>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:opacity-90 transition-opacity w-fit"
              >
                <span className="w-[40px] h-[40px] rounded-full bg-[#FFE9E9] text-[#7E2F36] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.27 8.27 0 0 0 4.84 1.56V6.79a4.85 4.85 0 0 1-1.07-.1Z" />
                  </svg>
                </span>
                <span className="text-[14px] font-medium">@creamydreamy</span>
              </a>
            </div>
          </div>

          {/* Column 2: Jam Operasional */}
          <div>
            <h3 className="font-bold text-[15px] mb-4">Jam Operasional</h3>
            <ul className="space-y-2 text-[14px] text-white/95">
              <li>Senin – Sabtu : 08.00 – 19.00 WIB</li>
              <li>Minggu : 09.00 – 17.00 WIB</li>
            </ul>
          </div>

          {/* Column 3: Studio & Dapur */}
          <div>
            <h3 className="font-bold text-[15px] mb-4">Studio &amp; Dapur</h3>
            <ul className="space-y-2 text-[14px] text-white/95">
              <li>Komplek Taman Cileunyi, Kab. Bandung, Jawa Barat</li>
              <li>hello@creamydreamycake.com</li>
              <li>+62 812 3456 7890</li>
            </ul>
          </div>
        </div>

        <p className="text-center text-[12px] md:text-[13px] text-white/90 pt-4">
          © 2026 Creamy Dreamy Cake Studio. Dibuat dengan penuh cinta &amp; rasa manis.
        </p>
      </div>
    </footer>
  );
}
