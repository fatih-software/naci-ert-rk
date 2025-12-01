import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Av. Naci Ertürk - 2005 yılında İstanbul Üniversitesi Hukuk Fakültesi mezunu. 17 yıllık tecrübe ile ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında uzman avukat.",
  openGraph: {
    title: "Hakkımızda | Av. Naci Ertürk",
    description: "2005 yılında İstanbul Üniversitesi Hukuk Fakültesi mezunu. 17 yıllık tecrübe ile profesyonel hukuki danışmanlık hizmeti.",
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 !text-white">Hakkımızda</h1>
            <p className="text-slate-300 text-lg">
              17 yıllık tecrübe ile hukuki çözüm ortağınız
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Profile Section */}
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row items-start gap-12 mb-16">
                {/* Image Side */}
                <div className="w-full lg:w-1/3 relative">
                  <div className="relative h-[400px] w-full rounded-sm overflow-hidden shadow-xl">
                    <img
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                      alt="Av. Naci Ertürk - İstanbul Üniversitesi Hukuk Fakültesi mezunu, 17 yıllık deneyimli avukat"
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-100 -z-10 rounded-sm"></div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-2/3">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-navy-900">
                    Av. Naci Ertürk
                  </h2>

                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p className="leading-relaxed">
                      2005 yılında İstanbul Üniversitesi Hukuk Fakültesi'nden mezun oldum. Mezuniyetimin ardından çeşitli hukuk bürolarında çalışarak deneyim kazandım ve 2008 yılından beri serbest avukatlık yapmaktayım.
                    </p>

                    <p className="leading-relaxed">
                      17 yılı aşkın süredir müvekkillerime en yüksek standartlarda hukuki hizmet sunmayı ilke edindim. Ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında uzmanlaşmış olup, her bir davaya özel önem ve titizlikle yaklaşıyorum.
                    </p>

                    <p className="leading-relaxed">
                      Hukuk, sadece yasaları bilmek değil, aynı zamanda insanları anlamak ve onların haklarını en iyi şekilde savunmaktır. Bu bilinçle, her müvekkilime kişiselleştirilmiş çözümler sunuyor ve hukuki süreçlerde yanlarında oluyorum.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-gold-500">
                      <h4 className="text-3xl font-bold text-gold-500 mb-2">17+</h4>
                      <p className="text-sm text-gray-600 uppercase tracking-wide">Yıllık Tecrübe</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-gold-500">
                      <h4 className="text-3xl font-bold text-gold-500 mb-2">2005</h4>
                      <p className="text-sm text-gray-600 uppercase tracking-wide">İstanbul Üniversitesi</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Values Section */}
            <ScrollReveal>
              <div className="bg-white p-10 rounded-lg shadow-md mb-16">
                <h3 className="text-2xl font-bold mb-8 text-navy-900 text-center">Değerlerimiz</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-navy-900">Güvenilirlik</h4>
                    <p className="text-gray-600">
                      Müvekkillerimizin güvenini kazanmak ve korumak en önemli önceliğimizdir. Her davada şeffaf ve dürüst bir yaklaşım sergileriz.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-navy-900">Profesyonellik</h4>
                    <p className="text-gray-600">
                      Hukuk alanındaki bilgi ve deneyimimizi sürekli güncel tutarak, müvekkillerimize en kaliteli hukuki hizmeti sunuyoruz.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gold-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-navy-900">Özveri</h4>
                    <p className="text-gray-600">
                      Her müvekkilimizin davasına kendi davamız gibi yaklaşıyor, haklarını savunmak için azimle çalışıyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Expertise Areas */}
            <ScrollReveal>
              <div className="bg-navy-900 text-white p-10 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-8 text-center">Uzmanlık Alanlarımız</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 !text-gold-400">Ceza Hukuku</h4>
                      <p className="text-slate-300">
                        Soruşturma ve kovuşturma aşamalarında müdafaa, suç mağdurlarının temsili, ceza davalarında savunma ve müşteki vekilliği konularında kapsamlı hizmet sunuyoruz.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 !text-gold-400">Aile Hukuku</h4>
                      <p className="text-slate-300">
                        Boşanma davaları, velayet ve nafaka talepleri, mal paylaşımı, evlilik sözleşmeleri ve aile içi şiddet konularında danışmanlık ve dava takibi yapıyoruz.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 !text-gold-400">Ticaret Hukuku</h4>
                      <p className="text-slate-300">
                        Şirket kuruluşu, birleşme ve devir işlemleri, ticari sözleşmeler, ortaklık uyuşmazlıkları ve ticari alacak takibi konularında hukuki destek sağlıyoruz.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 !text-gold-400">Miras Hukuku</h4>
                      <p className="text-slate-300">
                        Veraset ilamı işlemleri, vasiyetname düzenleme ve iptali, miras paylaşımı davaları, saklı pay talepleri ve terekenin yönetimi konularında danışmanlık veriyoruz.
                      </p>
                    </div>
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
