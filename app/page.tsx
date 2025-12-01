import Hero from "@/components/Hero";
import PracticeAreas from "@/components/PracticeAreas";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Testimonials from "@/components/Testimonials";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Ana Sayfa",
  description: "Av. Naci Ertürk - 17 yıllık tecrübe ile İstanbul'da ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık ve avukatlık hizmeti sunuyoruz.",
  openGraph: {
    title: "Av. Naci Ertürk | Profesyonel Hukuki Danışmanlık | İstanbul",
    description: "17 yıllık tecrübe ile ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık hizmeti.",
  },
}

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Attorney',
    name: 'Naci Ertürk',
    jobTitle: 'Avukat',
    url: 'https://www.example.com',
    image: 'https://www.example.com/og-image.jpg',
    description: '17 yıllık tecrübe ile ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında uzman avukat.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22',
      addressLocality: 'Bayrampaşa',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
    telephone: '+90-507-956-98-55',
    email: 'erturkhukukdanismanlik@gmail.com',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'İstanbul Üniversitesi Hukuk Fakültesi',
    },
    knowsAbout: ['Ceza Hukuku', 'Aile Hukuku', 'Ticaret Hukuku', 'Miras Hukuku'],
    areaServed: {
      '@type': 'City',
      name: 'İstanbul',
    },
  }

  const businessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Av. Naci Ertürk Hukuk Bürosu',
    image: 'https://www.example.com/og-image.jpg',
    '@id': 'https://www.example.com',
    url: 'https://www.example.com',
    telephone: '+90-507-956-98-55',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22',
      addressLocality: 'Bayrampaşa',
      addressRegion: 'İstanbul',
      postalCode: '34000',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.0082,
      longitude: 28.9784,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      // Sosyal medya linkleri buraya eklenebilir
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <AboutSection />
        <PracticeAreas />
        <Testimonials />
        <ContactSection />
      </main>
    </>
  );
}


