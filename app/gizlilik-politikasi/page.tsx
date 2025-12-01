import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Gizlilik Politikası",
    description: "Av. Naci Ertürk Hukuk Bürosu Gizlilik Politikası ve Çerez Kullanımı",
}

export default function Page() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-navy-900 text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 !text-white">Gizlilik Politikası</h1>
                        <p className="text-slate-300 text-lg">
                            Web Sitesi Gizlilik ve Çerez Politikası
                        </p>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-md">

                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-600 mb-8">
                                Bu gizlilik politikası, Av. Naci Ertürk Hukuk Bürosu'na ait web sitesini ziyaret eden kullanıcıların
                                gizliliğini korumak amacıyla hazırlanmıştır. Web sitemizi kullanarak bu politikayı kabul etmiş sayılırsınız.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">1. Toplanan Bilgiler</h2>
                            <p className="text-gray-700 mb-4">Web sitemiz aracılığıyla aşağıdaki bilgiler toplanabilir:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li><strong>İletişim Bilgileri:</strong> İsim, e-posta adresi, telefon numarası (iletişim formları aracılığıyla)</li>
                                <li><strong>Teknik Bilgiler:</strong> IP adresi, tarayıcı türü, işletim sistemi, ziyaret edilen sayfalar</li>
                                <li><strong>Çerez Bilgileri:</strong> Oturum bilgileri, tercihler, analitik veriler</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">2. Bilgilerin Kullanım Amaçları</h2>
                            <p className="text-gray-700 mb-4">Toplanan bilgiler şu amaçlarla kullanılır:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li>Hukuki danışmanlık taleplerinin değerlendirilmesi</li>
                                <li>İletişim taleplerinin yanıtlanması</li>
                                <li>Web sitesi performansının iyileştirilmesi</li>
                                <li>Kullanıcı deneyiminin geliştirilmesi</li>
                                <li>İstatistiksel analizler yapılması</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">3. Çerez Politikası</h2>
                            <p className="text-gray-700 mb-4">
                                Web sitemiz, kullanıcı deneyimini iyileştirmek ve site trafiğini analiz etmek amacıyla çerezler kullanmaktadır.
                            </p>

                            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">Çerez Türleri:</h3>
                            <div className="space-y-4 mb-6">
                                <div className="bg-slate-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-navy-900 mb-2">Zorunlu Çerezler</h4>
                                    <p className="text-gray-700 text-sm">
                                        Web sitesinin düzgün çalışması için gerekli olan temel çerezlerdir. Bu çerezler olmadan
                                        site düzgün çalışmayabilir.
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-navy-900 mb-2">Analitik Çerezler</h4>
                                    <p className="text-gray-700 text-sm">
                                        Ziyaretçilerin siteyi nasıl kullandığını anlamamıza yardımcı olan çerezlerdir.
                                        Bu bilgiler anonim olarak toplanır ve site performansını iyileştirmek için kullanılır.
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-navy-900 mb-2">Fonksiyonel Çerezler</h4>
                                    <p className="text-gray-700 text-sm">
                                        Kullanıcı tercihlerinizi hatırlayan ve gelişmiş özellikler sunan çerezlerdir.
                                    </p>
                                </div>
                            </div>

                            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">Çerezleri Yönetme:</h3>
                            <p className="text-gray-700 mb-6">
                                Tarayıcınızın ayarlarından çerezleri kabul etmeme, silme veya uyarı alma seçeneklerini
                                kullanabilirsiniz. Ancak çerezleri devre dışı bırakmanız durumunda web sitesinin bazı
                                özellikleri düzgün çalışmayabilir.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">4. Üçüncü Taraf Hizmetler</h2>
                            <p className="text-gray-700 mb-4">Web sitemizde kullanılan üçüncü taraf hizmetler:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li><strong>Google Analytics:</strong> Site trafiğini analiz etmek için</li>
                                <li><strong>Google Maps:</strong> Ofis konumunu göstermek için</li>
                                <li><strong>Sosyal Medya:</strong> Instagram entegrasyonu</li>
                            </ul>
                            <p className="text-gray-700 mb-6">
                                Bu hizmetlerin kendi gizlilik politikaları vardır ve bu politikalar onların kendi
                                sorumluluğundadır.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">5. Bilgi Güvenliği</h2>
                            <p className="text-gray-700 mb-6">
                                Kişisel bilgilerinizin güvenliğini sağlamak için endüstri standardı güvenlik önlemleri
                                alınmaktadır. Verileriniz SSL/TLS şifreleme ile korunmaktadır. Ancak internet üzerinden
                                yapılan hiçbir veri iletiminin %100 güvenli olmadığını unutmayınız.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">6. Dış Bağlantılar</h2>
                            <p className="text-gray-700 mb-6">
                                Web sitemiz, üçüncü taraf web sitelerine bağlantılar içerebilir. Bu sitelerin gizlilik
                                uygulamalarından sorumlu değiliz. Dış bağlantılara tıkladığınızda, o sitenin gizlilik
                                politikasını incelemenizi öneririz.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">7. Çocukların Gizliliği</h2>
                            <p className="text-gray-700 mb-6">
                                Web sitemiz 18 yaşın altındaki kişilere yönelik değildir. Bilerek 18 yaşın altındaki
                                kişilerden kişisel bilgi toplamıyoruz.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">8. Haklarınız</h2>
                            <p className="text-gray-700 mb-4">Kişisel verilerinizle ilgili olarak aşağıdaki haklara sahipsiniz:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li>Hangi kişisel verilerinizin işlendiğini öğrenme</li>
                                <li>Kişisel verilerinizin düzeltilmesini talep etme</li>
                                <li>Kişisel verilerinizin silinmesini talep etme</li>
                                <li>İletişim tercihlerinizi değiştirme</li>
                                <li>Veri işleme faaliyetlerine itiraz etme</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">9. Politika Değişiklikleri</h2>
                            <p className="text-gray-700 mb-6">
                                Bu gizlilik politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler olduğunda,
                                web sitemizde duyuru yaparak sizi bilgilendireceğiz. Politikadaki değişiklikleri düzenli
                                olarak kontrol etmenizi öneririz.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">10. İletişim</h2>
                            <p className="text-gray-700 mb-4">
                                Gizlilik politikamız hakkında sorularınız veya endişeleriniz varsa, bizimle iletişime geçebilirsiniz:
                            </p>
                            <div className="bg-gold-50 p-6 rounded-lg border-l-4 border-gold-500 mb-6">
                                <p className="text-gray-800 font-semibold mb-2">İletişim Bilgileri:</p>
                                <p className="text-gray-700">
                                    Av. Naci Ertürk<br />
                                    Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22<br />
                                    34000 Bayrampaşa/İstanbul<br />
                                    Telefon: +90 507 956 98 55<br />
                                    E-posta: nacierturk55@gmail.com
                                </p>
                            </div>

                            <div className="bg-navy-900 text-white p-6 rounded-lg mt-8">
                                <p className="text-sm mb-4">
                                    <strong>Son Güncelleme:</strong> 28 Kasım 2024
                                </p>
                                <p className="text-sm">
                                    Bu gizlilik politikası, yasal düzenlemelerdeki değişiklikler ve hizmetlerimizdeki
                                    güncellemeler doğrultusunda revize edilebilir. Web sitemizi kullanmaya devam ederek,
                                    güncel gizlilik politikasını kabul etmiş sayılırsınız.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
