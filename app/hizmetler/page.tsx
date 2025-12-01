import Container from "@/components/Container";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description: "Ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık hizmetleri. 17 yıllık tecrübe ile yanınızdayız.",
  openGraph: {
    title: "Hizmetlerimiz | Av. Naci Ertürk",
    description: "Ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık hizmetleri.",
  },
}

const services = [
  {
    title: "Ceza Hukuku",
    slug: "ceza-hukuku",
    image: "/images/services/ceza-hukuku.png",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
      </svg>
    ),
    description: "Soruşturma ve kovuşturma aşamalarında profesyonel savunma hizmeti sunuyoruz.",
    details: [
      "Ceza davalarında müdafaa ve savunma",
      "Suç mağdurlarının temsili ve müşteki vekilliği",
      "Soruşturma aşamasında hukuki danışmanlık",
      "İfade ve sorgu süreçlerinde temsil",
      "Tutuklama ve tahliye talepleri",
      "Uzlaştırma süreçlerinde temsil"
    ]
  },
  {
    title: "Aile Hukuku",
    slug: "aile-hukuku",
    image: "/images/services/aile-hukuku.png",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    description: "Boşanma, velayet ve nafaka konularında uzman destek sağlıyoruz.",
    details: [
      "Boşanma davaları ve anlaşmalı boşanma",
      "Velayet ve çocukla kişisel ilişki düzenleme",
      "Nafaka (iştirak, yoksulluk, tedbir) talepleri",
      "Mal paylaşımı ve tasfiye davaları",
      "Evlilik sözleşmeleri hazırlama",
      "Aile içi şiddet ve koruma kararları"
    ]
  },
  {
    title: "Ticaret Hukuku",
    slug: "ticaret-hukuku",
    image: "/images/services/ticaret-hukuku.png",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
    description: "Şirket kuruluşu ve ticari sözleşmelerde profesyonel hizmet veriyoruz.",
    details: [
      "Şirket kuruluşu ve tür değişikliği",
      "Birleşme, devir ve bölünme işlemleri",
      "Ticari sözleşmelerin hazırlanması ve incelenmesi",
      "Ortaklık uyuşmazlıkları ve pay devri",
      "Ticari alacak takibi ve icra işlemleri",
      "Rekabet hukuku danışmanlığı"
    ]
  },
  {
    title: "Miras Hukuku",
    slug: "miras-hukuku",
    image: "/images/services/miras-hukuku.jpg",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    description: "Veraset, vasiyetname ve miras paylaşımı konularında danışmanlık veriyoruz.",
    details: [
      "Veraset ilamı ve mirasçılık belgesi işlemleri",
      "Vasiyetname düzenleme ve iptali davaları",
      "Miras paylaşımı ve taksim davaları",
      "Saklı pay ve tenkis talepleri",
      "Mirastan mal kaçırma davaları",
      "Terekenin yönetimi ve tasfiyesi"
    ]
  }
];

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>

        <Container>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 !text-white">Hizmetlerimiz</h1>
            <p className="text-slate-300 text-lg">
              17 yıllık tecrübe ile geniş bir yelpazede sunduğumuz hukuki hizmetlerle her türlü yasal ihtiyacınızda yanınızdayız.
            </p>
          </div>
        </Container>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <Container>
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6 text-navy-900">Kapsamlı Hukuki Çözümler</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                Müvekkillerimize sunduğumuz hukuki hizmetlerde, her davanın kendine özgü dinamiklerini göz önünde bulundurarak,
                kişiselleştirilmiş çözümler üretiyoruz. Deneyimimiz ve uzmanlığımızla, hukuki süreçlerinizde size rehberlik ediyor,
                haklarınızı en güçlü şekilde savunuyoruz.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="p-6 bg-slate-50 rounded-lg">
                  <div className="text-gold-500 text-4xl font-bold mb-2">17+</div>
                  <div className="text-gray-600 font-semibold">Yıllık Tecrübe</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-lg">
                  <div className="text-gold-500 text-4xl font-bold mb-2">4</div>
                  <div className="text-gray-600 font-semibold">Uzmanlık Alanı</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-lg">
                  <div className="text-gold-500 text-4xl font-bold mb-2">%100</div>
                  <div className="text-gray-600 font-semibold">Müvekkil Memnuniyeti</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Services Grid - Detailed */}
      <section className="py-16">
        <Container>
          <ScrollReveal>
            <div className="space-y-12">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-white p-8 md:p-12 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300`}
                >
                  {/* Service Image */}
                  <div className="w-full lg:w-1/3">
                    <div className="relative h-64 rounded-lg overflow-hidden shadow-md">
                      <Image
                        src={service.image}
                        alt={`${service.title} - Profesyonel Hukuki Hizmetler`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-2/3">
                    <h3 className="text-3xl font-bold mb-4 text-navy-900">{service.title}</h3>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-lg mb-3 text-navy-900">Hizmet Kapsamımız:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start">
                            <svg className="w-5 h-5 text-gold-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-600">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/hizmetler/${service.slug}`}
                      className="inline-flex items-center px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      Detaylı Bilgi
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Hukuki Desteğe Mi İhtiyacınız Var?</h2>
            <p className="text-slate-300 text-lg mb-8">
              Deneyimli kadromuzla size en iyi hukuki çözümleri sunmak için buradayız.
              Hemen iletişime geçin, size nasıl yardımcı olabileceğimizi konuşalım.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-sm transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                İletişime Geçin
              </Link>
              <a
                href="tel:+905079569855"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-navy-900 text-white font-semibold rounded-sm transition-all duration-300"
              >
                Hemen Arayın
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}



