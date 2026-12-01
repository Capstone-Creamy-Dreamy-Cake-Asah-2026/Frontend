import { useEffect, useRef } from 'react';
import { GALLERY_WORKS } from '../data/bakeryData';

export default function Gallery() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return undefined;

    const timer = window.setInterval(() => {
      if (el.matches(':hover')) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({
        left: atEnd ? 0 : el.scrollLeft + 304,
        behavior: 'smooth',
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const handleNextScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    el.scrollTo({
      left: atEnd ? 0 : el.scrollLeft + 304,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="galeri"
      className="bg-[#FFE9E9] pt-10 pb-14 md:pt-14 md:pb-24 px-5 md:px-[120px] max-w-[1440px] mx-auto text-center scroll-mt-24 md:scroll-mt-28"
    >
      <h2 className="font-display text-[40px] md:text-[48px] leading-[48px] md:leading-[64px] text-[#7E2F36] mb-3">
        Setiap Kue Punya Cerita
      </h2>
      <p className="max-w-[699px] mx-auto mb-10 font-medium text-[15px] md:text-[20px] leading-[24px] md:leading-[32px] text-[#7E2F36]/85">
        Dibuat khusus sesuai momen dan keinginan pemesannya. Lihat sebagian karya kami dan temukan
        inspirasi untuk perayaanmu.
      </p>

      {/* Mobile 2-col grid / Desktop 288x358 cards with 16px gap (4 x 288 + 3 x 16 = 1200px) */}
      <div
        ref={sliderRef}
        className="grid grid-cols-2 gap-3 sm:gap-4 md:flex md:gap-[16px] md:overflow-x-auto md:snap-x md:snap-mandatory scrollbar-hide max-w-[1200px] mx-auto"
      >
        {GALLERY_WORKS.map((work) => (
          <article
            key={work.id}
            className="card-hover md:flex-none md:w-[288px] md:h-[358px] bg-white border border-[#7E2F36] rounded-[16px] p-[8px] md:p-[12px] text-center md:snap-start flex flex-col"
          >
            <div className="aspect-square md:h-[260px] md:aspect-auto border border-[#7E2F36] rounded-[12px] overflow-hidden mb-2.5 md:mb-3 bg-[#FFE9E9] shrink-0">
              <img
                src={work.img}
                alt={work.title}
                className="object-cover w-full h-full hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <h3 className="text-[14px] md:text-[20px] font-bold md:font-semibold leading-[20px] md:leading-[24px] text-[#7E2F36] mb-0.5 truncate">
              {work.title}
            </h3>
            <p className="text-[12px] md:text-[14px] leading-[18px] md:leading-[20px] text-[#9B3842] font-normal truncate">
              {work.desc}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 md:mt-10">
        <button
          type="button"
          onClick={handleNextScroll}
          className="inline-flex items-center gap-2 px-[24px] py-[12px] rounded-full bg-[#7E2F36] hover:bg-[#9B3842] text-white font-semibold text-[14px] leading-[20px] tracking-[0.14px] transition-colors cursor-pointer"
        >
          <span>Lihat Semua Karya</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
