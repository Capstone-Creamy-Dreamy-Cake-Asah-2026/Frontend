import { useState } from 'react';
import creamSvg from '../assets/cream.svg';
import { CAKE_MENU_PAGES } from '../data/bakeryData';
import { TopPriceWave, TriangleArrow } from './DecorativeOrnaments';

export default function PriceMenu() {
  const [pageIndex, setPageIndex] = useState(0);
  const currentItems = CAKE_MENU_PAGES[pageIndex];

  const handlePrev = () => {
    setPageIndex((prev) => (prev === 0 ? CAKE_MENU_PAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev === CAKE_MENU_PAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="harga"
      className="relative w-full bg-[#FFE9E9] scroll-mt-24 md:scroll-mt-28 lg:min-h-[1150px]"
    >
      {/* Mobile / Tablet fallback wave + solid #D94F5C */}
      <div className="lg:hidden">
        <TopPriceWave />
      </div>

      {/* Desktop background directly using src/assets/cream.svg (1440x1037) */}
      <img
        src={creamSvg}
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />

      <div className="relative z-10 bg-[#D94F5C] lg:bg-transparent px-5 md:px-10 lg:px-[60px] pt-2 lg:pt-[280px] pb-8 lg:pb-[170px]">
        <div className="max-w-[1232px] mx-auto">
          <h2 className="font-display text-[40px] md:text-[48px] leading-[48px] md:leading-[64px] text-white text-center mb-8 md:mb-10">
            Mulai dari Harga
          </h2>

          {/* Carousel with Left / Right Triangle Arrows */}
          <div className="relative flex items-center justify-center gap-2 md:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Daftar harga sebelumnya"
              className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#FFE9E9] hover:text-white hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
            >
              <TriangleArrow direction="left" className="w-[24px] h-[24px]" />
            </button>

            {/* 3x3 Grid: 361px card width on desktop with 16px gap per DESIGN.md */}
            <div className="flex-1 max-w-[1115px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[16px]">
              {currentItems.map((cake, idx) => {
                const isAltCol = idx % 3 === 1;
                return (
                  <a
                    key={cake.id}
                    href="#cara-pesan"
                    className={`group w-full lg:max-w-[361px] text-left border border-[#7E2F36] rounded-[12px] md:rounded-[16px] p-[12px] md:p-[14px] flex items-center gap-[12px] md:gap-[14px] transition-colors ${
                      isAltCol
                        ? 'bg-[#FFE9E9] hover:bg-white'
                        : 'bg-white hover:bg-[#FFE9E9]'
                    }`}
                  >
                    <div className="w-[52px] h-[52px] md:w-[112px] md:h-[112px] rounded-[10px] md:rounded-[12px] overflow-hidden border border-[#7E2F36]/20 bg-[#FFE9E9] shrink-0">
                      <img
                        src={cake.img}
                        alt={cake.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold md:font-semibold text-[14px] md:text-[18px] leading-[18px] md:leading-[22px] text-[#9B3842] wrap-break-word">
                        {cake.name}
                      </h3>
                      <p className="text-[12px] md:text-[13px] leading-[16px] md:leading-[18px] text-[#7E2F36]/80 mb-1.5 md:mb-2.5 wrap-break-word">
                        {cake.size}
                      </p>
                      <p className="text-[11px] md:text-[13px] leading-[15px] text-[#9B3842] mb-0.5">
                        Mulai dari
                      </p>
                      <p className="font-bold md:font-extrabold text-[16px] md:text-[20px] leading-[20px] text-[#7E2F36]">
                        {cake.priceLabel}
                      </p>
                    </div>

                    <span className="text-[#D94F5C] group-hover:text-[#7E2F36] group-hover:translate-x-0.5 transition-all shrink-0">
                      <TriangleArrow
                        direction="right"
                        className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]"
                      />
                    </span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Daftar harga berikutnya"
              className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#FFE9E9] hover:text-white hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
            >
              <TriangleArrow direction="right" className="w-[24px] h-[24px]" />
            </button>
          </div>

          {/* Mobile Carousel Controls */}
          <div className="flex sm:hidden items-center justify-center gap-4 mt-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Halaman harga sebelumnya"
              className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <TriangleArrow direction="left" className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-white">
              Halaman {pageIndex + 1} / {CAKE_MENU_PAGES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Halaman harga berikutnya"
              className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <TriangleArrow direction="right" className="w-4 h-4" />
            </button>
          </div>

          <p className="text-center text-white/95 font-medium text-[13px] md:text-[15px] leading-[20px] md:leading-[24px] mt-8 max-w-[780px] mx-auto">
            *Harga yang tertera adalah harga mulai dari. Harga final ditentukan berdasarkan desain
            dan tingkat kerumitan.
          </p>
        </div>
      </div>
    </section>
  );
}
