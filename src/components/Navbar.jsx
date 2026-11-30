import { useState } from 'react';
import logoImg from '../assets/logo.png';

const NAV_LINKS = [
  { label: 'Galeri Karya', href: '#galeri' },
  { label: 'Custom Order', href: '#harga' },
  { label: 'Cara Pesan', href: '#cara-pesan' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Lacak Pesanan', href: '#cara-pesan' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed z-40 top-4 md:top-5 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[358px] md:max-w-[907px]">
      <div className="bg-[#7E2F36] text-white rounded-full h-[64px] md:h-[80px] px-5 md:px-10 flex items-center justify-between shadow-[0_4px_16px_rgba(89,64,69,0.10)] backdrop-blur-md">
        <a
          href="#top"
          className="flex items-center gap-3 font-display text-[20px] md:text-[26px] leading-none tracking-[-0.5px] whitespace-nowrap hover:opacity-95 transition-opacity"
        >
          <span className="w-[32px] h-[39px] md:w-[34px] md:h-[42px] rounded-t-full rounded-b-md overflow-hidden border border-[#FFE9E9]/70 bg-[#FFE9E9] shrink-0 block">
            <img
              src={logoImg}
              alt="Logo Creamy Dreamy Cake"
              className="w-full h-full object-cover"
            />
          </span>
          <span>Creamy Dreamy Cake</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-semibold tracking-[0.14px] whitespace-nowrap">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#FFE9E9] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
          className="md:hidden w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav className="md:hidden mt-2 bg-[#7E2F36] text-white rounded-[24px] p-4 shadow-[0_4px_16px_rgba(89,64,69,0.18)] border border-[#FFE9E9]/20 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#9B3842] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
