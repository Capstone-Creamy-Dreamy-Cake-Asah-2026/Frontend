import { WHY_CHOOSE_REASONS } from '../data/bakeryData';

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FFE9E9] w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-stretch">
        {/* Left Featured Custom Cake Image */}
        <div className="w-full lg:w-[560px] h-[340px] sm:h-[420px] lg:h-[540px] shrink-0 bg-white overflow-hidden">
          <img
            src="/assets/why-mermaid-cake.svg"
            alt="Kue ulang tahun custom tema mermaid Creamy Dreamy Cake"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Reasons List */}
        <div className="flex-1 px-5 sm:px-8 lg:px-16 py-12 lg:py-16 flex flex-col justify-center">
          <h2 className="font-display text-[38px] md:text-[48px] leading-[46px] md:leading-[58px] text-[#7E2F36] mb-7">
            Kenapa Pilih Creamy Dreamy?
          </h2>

          <div className="flex flex-col gap-[14px] max-w-[660px]">
            {WHY_CHOOSE_REASONS.map((reason) => (
              <div
                key={reason.num}
                className="bg-[#7E2F36] rounded-full p-[12px] pr-6 flex items-center gap-4"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#FFE9E9] flex items-center justify-center shrink-0">
                  <span className="font-display text-[24px] leading-none text-[#7E2F36]">
                    {reason.num}.
                  </span>
                </div>
                <p className="font-semibold text-[13px] md:text-[14px] leading-[20px] text-white">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
