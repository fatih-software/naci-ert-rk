import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "İletişim",
  description: "Av. Naci Ertürk ile iletişime geçin. Hukuki danışmanlık için randevu alın. İstanbul Bayrampaşa merkezli hukuk ofisi. Telefon: +90 507 956 98 55",
  openGraph: {
    title: "İletişim | Av. Naci Ertürk",
    description: "Hukuki danışmanlık için bizimle iletişime geçin. Size en kısa sürede dönüş yapacağız.",
  },
}

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 !text-white">İletişim</h1>
            <p className="text-slate-300 text-lg">
              Hukuki danışmanlık için bizimle iletişime geçin. Size en kısa sürede dönüş yapacağız.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <ScrollReveal>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-8 text-navy-900 text-center">İletişim Bilgileri</h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">E-posta</h3>
                      <a href="mailto:nacierturk55@gmail.com" className="text-gold-600 hover:text-gold-700 block mb-1">
                        nacierturk55@gmail.com
                      </a>
                      <a href="mailto:erturkhukukdanismanlik@gmail.com" className="text-gold-600 hover:text-gold-700 block">
                        erturkhukukdanismanlik@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Telefon</h3>
                      <a href="tel:+905079569855" className="text-gold-600 hover:text-gold-700">
                        +90 507 956 98 55
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Adres</h3>
                      <p className="text-gray-600">Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22<br />Bayrampaşa / İstanbul</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Çalışma Saatleri</h3>
                      <p className="text-gray-600">Pazartesi - Cuma: 09:00 - 18:00</p>
                      <p className="text-gray-600">Cumartesi: Randevu ile</p>
                      <p className="text-gray-600">Pazar: Kapalı</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 p-6 bg-gold-50 rounded-lg border border-gold-200">
                  <h3 className="font-semibold text-lg mb-3 text-navy-900">Randevu Almak İçin</h3>
                  <p className="text-gray-700 mb-4">
                    Hukuki danışmanlık hizmetlerimizden yararlanmak için lütfen yukarıdaki iletişim bilgilerinden bize ulaşın.
                    Randevu talebinizi telefon veya e-posta yoluyla iletebilirsiniz.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+905079569855" className="inline-flex items-center justify-center px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-md transition-all">
                      Hemen Arayın
                    </a>
                    <a href="mailto:nacierturk55@gmail.com" className="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-gray-50 text-navy-900 font-semibold rounded-md border-2 border-navy-900 transition-all">
                      E-posta Gönderin
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

