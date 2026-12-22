import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Header } from '@/presentation/sections/Header/Header';
import { Hero } from '@/presentation/sections/Hero/Hero';
import { TechMarquee } from '@/presentation/sections/TechMarquee/TechMarquee';
import { Clients, Partners } from '@/presentation/sections/LogoWall/LogoWall';
import { About } from '@/presentation/sections/About/About';
import { Services } from '@/presentation/sections/Services/Services';
import { Work } from '@/presentation/sections/Work/Work';
import { Process } from '@/presentation/sections/Process/Process';
import { Sectors } from '@/presentation/sections/Sectors/Sectors';
import { WhyUs } from '@/presentation/sections/WhyUs/WhyUs';
import { CtaBand } from '@/presentation/sections/CtaBand/CtaBand';
import { Contact } from '@/presentation/sections/Contact/Contact';
import { Footer } from '@/presentation/sections/Footer/Footer';
import { FloatingActions } from '@/presentation/sections/FloatingActions/FloatingActions';

export function HomePage() {
  const { locale, content } = useLocale();
  return (
    <>
      <a href="#main" className="skip-link">
        {content.common.skipToContent}
      </a>
      <Header />
      {/* key={locale} replays entrance animations when the language changes */}
      <main id="main" key={locale}>
        <Hero />
        <TechMarquee />
        <Clients />
        <About />
        <Services />
        <Work />
        <Process />
        <Sectors />
        <WhyUs />
        <Partners />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
