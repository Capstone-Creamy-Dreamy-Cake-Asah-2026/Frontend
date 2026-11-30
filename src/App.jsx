import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { DottedRibbon } from './components/DecorativeOrnaments';
import Gallery from './components/Gallery';
import PriceMenu from './components/PriceMenu';
import Flavours from './components/Flavours';
import HowToOrder from './components/HowToOrder';
import WhyChooseUs from './components/WhyChooseUs';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FFE9E9] text-[#7E2F36] overflow-x-clip">
      <Navbar />

      <main>
        <Hero />

        {/* Divider 1: Pita pearl miring naik ke kanan (-5.644deg), berjalan ke kiri */}
        <DottedRibbon
          angle={-5.644}
          direction="left"
          bottomBg="#FFE9E9"
          className="-mt-12 md:-mt-[96px] z-20"
        />

        {/* Section 2: Setiap Kue Punya Cerita */}
        <Gallery />

        {/* Section 3: Mulai dari Harga (menggunakan src/assets/cream.svg di desktop) */}
        <PriceMenu />

        {/* Divider 2: Pita pearl miring turun ke kanan (+5.644deg) mengikuti tepi bawah cream.svg */}
        <DottedRibbon
          angle={5.644}
          direction="right"
          bottomBg="#FFE9E9"
          className="bg-[#D94F5C] lg:bg-transparent -mt-2 lg:-mt-[180px] z-20"
        />

        {/* Section 4: Pilih Rasa Favoritmu */}
        <Flavours />

        {/* Section 5: Cara Pesan */}
        <HowToOrder />

        {/* Section 6: Kenapa Pilih Creamy Dreamy? */}
        <WhyChooseUs />

        {/* Section 7: FAQ */}
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
