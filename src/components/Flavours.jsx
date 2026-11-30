import { BASE_SPONGES, CAKE_FLAVOURS } from '../data/bakeryData';

export default function Flavours() {
  const topRow = CAKE_FLAVOURS.slice(0, 5);
  const bottomRow = CAKE_FLAVOURS.slice(5);

  const renderFlavourCard = (flavour) => (
    <div key={flavour.id} className="flex flex-col items-center text-center">
      <div className="w-full max-w-[144px] aspect-square rounded-[12px] border border-[#7E2F36] overflow-hidden bg-white mb-2">
        <img
          src={flavour.img}
          alt={flavour.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <span className="font-bold text-[13px] leading-[18px] text-[#7E2F36]">
        {flavour.name}
      </span>
      <span className="text-[11px] leading-[15px] text-[#9B3842] mt-0.5 max-w-[144px]">
        {flavour.subtitle}
      </span>
    </div>
  );

  return (
    <section
      id="rasa"
      className="bg-[#FFE9E9] pt-10 pb-16 md:pt-14 md:pb-24 px-5 md:px-[120px] max-w-[1440px] mx-auto"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-display text-[40px] md:text-[48px] leading-[48px] md:leading-[64px] text-[#7E2F36] mb-8 md:mb-10">
          Pilih Rasa Favoritmu
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left: Base Sponge-Cake (clean photo + name matching screenshot) */}
          <div className="w-full lg:w-[220px] shrink-0">
            <h3 className="font-bold text-[15px] leading-[22px] text-[#7E2F36] text-center mb-3">
              Base Sponge-Cake
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {BASE_SPONGES.map((base) => (
                <div
                  key={base.id}
                  className="bg-white rounded-[16px] p-2.5 border border-[#7E2F36] text-center"
                >
                  <div className="w-full h-[116px] md:h-[132px] rounded-[12px] overflow-hidden border border-[#7E2F36]/20 bg-[#FFE9E9] mb-2">
                    <img
                      src={base.img}
                      alt={`Base sponge ${base.name}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-bold text-[14px] leading-[20px] text-[#7E2F36] pb-0.5">
                    {base.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Cake Flavour (5 top + 4 bottom centered) */}
          <div className="flex-1 w-full">
            <h3 className="font-bold text-[15px] leading-[22px] text-[#7E2F36] text-center mb-4">
              Cake Flavour
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
              {topRow.map(renderFlavourCard)}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:max-w-[80%] mx-auto">
              {bottomRow.map(renderFlavourCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
