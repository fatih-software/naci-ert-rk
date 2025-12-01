import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "KVKK Aydınlatma Metni",
    description: "Av. Naci Ertürk Hukuk Bürosu Kişisel Verilerin Korunması ve İşlenmesi Aydınlatma Metni",
}

export default function Page() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-navy-900 text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 !text-white">KVKK Aydınlatma Metni</h1>
                        <p className="text-slate-300 text-lg">
                            Kişisel Verilerin Korunması ve İşlenmesi Hakkında Bilgilendirme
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
                                6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, veri sorumlusu sıfatıyla Av. Naci Ertürk Hukuk Bürosu olarak kişisel verilerinizin işlenmesine ilişkin sizleri bilgilendirmek isteriz.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">1. Veri Sorumlusu</h2>
                            <p className="text-gray-700 mb-6">
                                Av. Naci Ertürk<br />
                                Adres: Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22, 34000 Bayrampaşa/İstanbul<br />
                                Telefon: +90 507 956 98 55<br />
                                E-posta: nacierturk55@gmail.com
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">2. İşlenen Kişisel Veriler</h2>
                            <p className="text-gray-700 mb-4">Hukuk büromuz tarafından işlenen kişisel veriler:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li>Kimlik Bilgileri (Ad, soyad, T.C. kimlik numarası)</li>
                                <li>İletişim Bilgileri (Telefon, e-posta, adres)</li>
                                <li>Hukuki İşlem Bilgileri (Dava dosyaları, sözleşmeler, belgeler)</li>
                                <li>Finansal Bilgiler (Ödeme bilgileri, fatura bilgileri)</li>
                                <li>Görsel ve İşitsel Kayıtlar (Ofis güvenlik kameraları)</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">3. Kişisel Verilerin İşlenme Amaçları</h2>
                            <p className="text-gray-700 mb-4">Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li>Hukuki danışmanlık ve avukatlık hizmetlerinin sunulması</li>
                                <li>Dava takibi ve hukuki süreçlerin yürütülmesi</li>
                                <li>Müvekkil-avukat ilişkisinin kurulması ve yönetilmesi</li>
                                <li>Yasal yükümlülüklerin yerine getirilmesi</li>
                                <li>Finansal işlemlerin gerçekleştirilmesi</li>
                                <li>İletişim faaliyetlerinin yürütülmesi</li>
                                <li>Güvenlik önlemlerinin alınması</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">4. Kişisel Verilerin Aktarılması</h2>
                            <p className="text-gray-700 mb-6">
                                Kişisel verileriniz, hukuki yükümlülüklerimiz çerçevesinde mahkemeler, icra daireleri, savcılıklar,
                                kolluk kuvvetleri ve diğer kamu kurum ve kuruluşları ile paylaşılabilmektedir. Ayrıca, hizmet
                                aldığımız bilişim, arşivleme ve danışmanlık firmaları ile de sınırlı olarak paylaşılabilmektedir.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">5. Kişisel Verilerin Toplanma Yöntemi</h2>
                            <p className="text-gray-700 mb-6">
                                Kişisel verileriniz, sözlü, yazılı veya elektronik ortamda; ofisimize yapılan ziyaretler,
                                telefon görüşmeleri, e-posta, web sitesi iletişim formları, sosyal medya ve benzeri kanallar
                                aracılığıyla toplanmaktadır.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">6. Kişisel Veri Sahibinin Hakları</h2>
                            <p className="text-gray-700 mb-4">KVKK'nın 11. maddesi uyarınca, kişisel veri sahipleri olarak aşağıdaki haklara sahipsiniz:</p>
                            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                                <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme</li>
                                <li>Kişisel verilerinizin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme</li>
                                <li>Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme</li>
                                <li>Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme</li>
                                <li>KVKK'da öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme</li>
                                <li>Düzeltme, silme ve yok edilme işlemlerinin kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme</li>
                                <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
                                <li>Kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
                            </ul>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">7. Başvuru Yöntemi</h2>
                            <p className="text-gray-700 mb-6">
                                Yukarıda belirtilen haklarınızı kullanmak için kimliğinizi tespit edici belgeler ile birlikte
                                talebinizi aşağıdaki adrese yazılı olarak veya kayıtlı elektronik posta (KEP) adresi, güvenli
                                elektronik imza, mobil imza ya da ilgili kişi tarafından büromuzda daha önce bildirilen ve
                                sistemimizde kayıtlı bulunan elektronik posta adresini kullanmak suretiyle iletebilirsiniz:
                            </p>
                            <div className="bg-gold-50 p-6 rounded-lg border-l-4 border-gold-500 mb-6">
                                <p className="text-gray-800 font-semibold mb-2">Başvuru Adresi:</p>
                                <p className="text-gray-700">
                                    Av. Naci Ertürk<br />
                                    Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22<br />
                                    34000 Bayrampaşa/İstanbul<br />
                                    E-posta: nacierturk55@gmail.com
                                </p>
                            </div>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">8. Veri Saklama Süreleri</h2>
                            <p className="text-gray-700 mb-6">
                                Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen
                                zamanaşımı süreleri dikkate alınarak saklanmaktadır. Avukatlık mesleği gereği, dava dosyaları
                                ve ilgili belgeler yasal saklama sürelerine uygun olarak muhafaza edilmektedir.
                            </p>

                            <h2 className="text-2xl font-bold text-navy-900 mt-8 mb-4">9. Güvenlik Önlemleri</h2>
                            <p className="text-gray-700 mb-6">
                                Kişisel verilerinizin güvenliğini sağlamak amacıyla gerekli teknik ve idari tedbirler
                                alınmaktadır. Verileriniz yetkisiz erişime, kayba veya değişikliğe karşı korunmaktadır.
                            </p>

                            <div className="bg-navy-900 text-white p-6 rounded-lg mt-8">
                                <p className="text-sm">
                                    <strong>Son Güncelleme:</strong> 28 Kasım 2024<br />
                                    Bu aydınlatma metni, yasal düzenlemelerdeki değişiklikler doğrultusunda güncellenebilir.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
