import heroSvg from '../assets/hero-photo.jpg';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full bg-surface overflow-hidden md:h-[878px] flex items-center"
    >
      {/* Left Copy Column aligned to 1440px content grid (120px left margin, 564px text width) */}
      <div className="max-w-[1440px] w-full mx-auto h-full flex items-center relative z-10 pointer-events-none">
        <div className="w-full md:w-[55.5%] px-5 sm:px-8 md:pl-[72px] lg:pl-[120px] md:pr-6 py-4 md:py-0 flex flex-col gap-[24px] pointer-events-auto">
          <div className="max-w-[564px]">
            <p className="font-bold text-[16px] md:text-[20px] leading-[26px] md:leading-[32px] text-primary mb-3">
              Rayakan Momen Spesial dengan
            </p>
            <h1 className="font-display text-[48px] sm:text-[56px] md:text-[64px] leading-[56px] md:leading-[72px] text-primary wavy-underline-light">
              Creamy Dreamy Cake
            </h1>
          </div>

          <p className="font-medium text-[15px] md:text-[20px] leading-[24px] md:leading-[32px] text-primary/90 max-w-[564px]">
            Custom Korean cake, bento cake, dan cupcake dengan bahan premium pilihan. Dibuat fresh
            setiap hari dengan penuh cinta untuk menyempurnakan hari bahagiamu.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-[4px]">
            <a
              href="#harga"
              className="inline-flex items-center justify-center px-[24px] py-[12px] rounded-full bg-primary hover:bg-[#9B3842] text-white font-semibold text-[14px] leading-[20px] tracking-[0.14px] transition-colors"
            >
              Custom Kue Sekarang
            </a>
            <a
              href="#galeri"
              className="inline-flex items-center justify-center px-[24px] py-[12px] rounded-full bg-white hover:bg-[#FFE9E9] text-primary border border-primary font-semibold text-[14px] leading-[20px] tracking-[0.14px] transition-colors"
            >
              Lihat Karya Kami
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Right Photo: directly using src/assets/hero.svg */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[45.3%] max-w-[680px] pointer-events-none select-none">
        <img
          src="/assets/hero-photo.jpg"
          alt="Buket cupcake bunga pastel Creamy Dreamy Cake"
          className="w-full h-full object-cover object-left-top"
        />
      </div>

      {/* Mobile Framed Hero Card */}
      <div className="md:hidden w-full px-5 pb-12">
        <div className="rounded-[24px] border-2 border-primary overflow-hidden bg-white">
          <img
            src={heroSvg}
            alt="Buket cupcake bunga pastel Creamy Dreamy Cake"
            className="w-full h-[320px] object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
