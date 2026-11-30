import { useState } from 'react';
import { FAQ_ITEMS } from '../data/bakeryData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="bg-[#7E2F36] py-16 md:py-24 px-5 md:px-[120px] scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-[1200px] mx-auto flex flex-col-reverse lg:flex-row items-start gap-10 lg:gap-14">
        {/* Left: FAQ White Cards (up to 820px per DESIGN.md 5.8) */}
        <div className="w-full lg:max-w-[820px] flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isExpanded = openIndex === idx;
            return (
              <div
                key={item.question}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="bg-white rounded-[16px] px-5 py-4 cursor-pointer border border-[#FFE9E9]/30 hover:bg-[#FFE9E9]/95 transition-colors"
              >
                <h3 className="font-bold text-[14px] md:text-[15px] leading-[22px] text-[#9B3842] mb-1">
                  {item.question}
                </h3>
                {isExpanded && (
                  <p className="text-[12px] md:text-[13px] leading-[20px] text-[#7E2F36]/85">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Heading */}
        <div className="w-full lg:w-[320px] shrink-0 text-left">
          <h2 className="font-display text-[42px] md:text-[48px] leading-[46px] md:leading-[54px] text-[#FFE9E9] mb-4">
            Masih ada
            <br />
            pertanyaan?
          </h2>
          <p className="text-[14px] leading-[22px] text-[#FFE9E9]/90">
            Jangan ragu untuk menghubungi tim kami melalui Instagram atau WhatsApp untuk konsultasi
            desain, ukuran, dan jadwal ketersediaan kue impianmu.
          </p>
        </div>
      </div>
    </section>
  );
}
