import Navbar from '@/components/Navbar';
import { AnnounceBar, HowPop, PhotosPop, PopHero, ReviewPop, Vitrina } from '@/components/home/PopHome';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Faq from '@/components/Faq';
import JsonLd, { websiteJsonLd, localBusinessJsonLd, faqJsonLd } from '@/components/JsonLd';
import { homeFaqs } from '@/lib/faqs';

export default function Home() {
  return (
    <main className="min-h-dvh overflow-x-clip bg-cream text-ink">
      <JsonLd data={[websiteJsonLd(), localBusinessJsonLd(), faqJsonLd(homeFaqs)]} />
      <AnnounceBar />
      <Navbar />
      {/* Simple y comercial: portada corta y los productos en la primera pantalla. */}
      <PopHero />
      <Vitrina />
      <HowPop />
      <ReviewPop />
      <PhotosPop />

      <Faq items={homeFaqs} title="Preguntas sobre cómo pedir." />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
