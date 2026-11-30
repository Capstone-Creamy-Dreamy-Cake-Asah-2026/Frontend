import { ORDER_STEPS } from '../data/bakeryData';

export default function HowToOrder() {
  return (
    <section
      id="cara-pesan"
      className="bg-[#7E2F36] rounded-t-[40px] md:rounded-t-[64px] py-[60px] px-5 md:px-[120px] text-center scroll-mt-24 md:scroll-mt-28"
    >
      <div className="max-w-[1064px] mx-auto">
        <h2 className="font-display text-[38px] md:text-[44px] leading-[48px] md:leading-[56px] text-[#FFE9E9] wavy-underline-light mb-[56px]">
          Cara Pesan
        </h2>

        {/* 4 cards (254x116 white card + 40px top circle overhang = 156px total height, gap 16px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-center gap-x-[16px] gap-y-14 pt-4">
          {ORDER_STEPS.map((step) => (
            <div
              key={step.num}
              className="relative bg-white rounded-[16px] lg:w-[254px] min-h-[116px] px-4 pt-[44px] pb-4 flex items-center justify-center"
            >
              {/* Overlapping 80x80 Rose Circle (pure #D94F5C, centered on top edge) */}
              <div className="absolute -top-[40px] left-1/2 -translate-x-1/2 w-[80px] h-[80px] rounded-full bg-[#D94F5C] flex items-center justify-center">
                <span className="font-display text-[40px] leading-[40px] text-white">
                  {step.num}.
                </span>
              </div>

              <p className="font-bold text-[18px] md:text-[20px] leading-[24px] text-[#7E2F36]">
                {step.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
