import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const reviews = [
    {
        name: "Melisa Yamaç",
        rating: 5,
        date: "2 ay önce",
        text: "Aldığımız avukatlık hizmetinden memnun kaldık. İzlediğimiz yol ve bilgilendirmeler için teşekkür ederim. Tavsiye ederim"
    },
    {
        name: "Leyla Korkmaz",
        rating: 5,
        date: "2 ay önce",
        text: "Bölgedeki en iyi ceza avukatıdır ,gönül rahatlığıyla işlerinizi emanet edebilirsiniz"
    },
    {
        name: "Tayfun Aslan",
        rating: 5,
        date: "bir yıl önce",
        text: "Naci bey gerçekten işini biliyor geldi ve günlerdir uğraştığımız işimizi saatler içinde çözdü internetten tanışmıştık başta pek güvenmedim ama emin olun hiç düşünmeden güvenebileceğiniz iyi bir avukattır"
    },
    {
        name: "Beriyan Kaya",
        rating: 5,
        date: "2 yıl önce",
        text: "\"Yanlışlıkla tutuklanabilirsiniz; ama hiçbir zaman yanlışlıkla salıverilmezsiniz\" her iki durumda da iyi bir avukata ihtiyacınız olacaktır. Ceza hukuku alanında profesyonel bir avukat."
    },
    {
        name: "Dilek Demirkaya",
        rating: 5,
        date: "bir yıl önce",
        text: "Naci Bey,gerçekten işinin ehli bir avukat cozümlenmesi cok karmaşık olan bir davamızın takibini cok iyi bir sekilde yaptı.Sayesinde davayı kazandık .Kendisine teşekkür ediyoruz.."
    },
    {
        name: "batuhan çiçek",
        rating: 5,
        date: "2 yıl önce",
        text: "Hayattaki şansımı Av. Naci Bey ile tanışarak yaşadım. Kendisi gerçekten çok profesyonel ve mesleğini layığıyla yapan bir Ceza avukatı. Dosyamın kapanmasında çok yardımı dokundu. Emeklerinden dolayı çok teşekkür ediyorum. Israrla tavsiye ederim."
    },
    {
        name: "filiz Alim",
        rating: 5,
        date: "2 yıl önce",
        text: "Naci bey hem iş ahlakı hem avukatlık bakımından gerçekten işini layıkıyla yerine getiren bir avukattır. Dosyamızı kısa sürede çözmesinin yanında süreç boyunca her konuda bize yardımcı olmuştur."
    },
    {
        name: "Nail Şahin",
        rating: 5,
        date: "2 yıl önce",
        text: "Avukat Naci Bey ceza dosyamızı çok kısa sürede çözerek bize çok yardımcı olmuştur.güvenebileceğiz nadir avukatlardan dir.ceza dosyaları için tavsiye edebileceğim tek isim .her şey için teşekkürler."
    },
    {
        name: "oyun karanlağı",
        rating: 5,
        date: "2 yıl önce",
        text: "Güncel araştırma yapabilen, sorduğum sorulara hızlı cevap verebilen ve mesleki olarak kendini üst seviyede geliştirmiş olan avukatım Naci beye samimiyetinden dolayı teşekkür ederim. İSTANBUL'DAKİ EN iyi ceza avukatı."
    },
    {
        name: "gökhan karadaban",
        rating: 5,
        date: "2 yıl önce",
        text: "Naci bey sadece davalara baktığı dosyalarda degil hayatının her anında disiplini ve ahlakı sayesinde takdir edilicek bir hukukcudur.davalarına muvekkillerine gosterdiği özen ve ilgiyle hep hatırlanıcak değerli kişilik hayatın basarılarla dolu olsun."
    },
    {
        name: "kerem erden",
        rating: 5,
        date: "2 yıl önce",
        text: "Naci bey Avukatlık mesleğini layıkıyla yerine getiren hak için hukuk için mücadele eden Türkiye'nin en iyi ceza avukatlarından biridir. Gönül rahatlığıyla tavsiye ederim"
    }
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-slate-50">
            <ScrollReveal>
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <h2 className="text-3xl md:text-4xl font-bold">Müşteri Yorumları</h2>
                        </div>
                        <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
                        <p className="text-gray-600 text-lg">
                            Müvekkillerimizin deneyimlerini okuyun ve neden bizi tercih ettiklerini öğrenin.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-gold-500"
                            >
                                {/* Rating Stars */}
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-gray-700 mb-4 leading-relaxed italic">
                                    "{review.text}"
                                </p>

                                {/* Reviewer Info */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <div>
                                        <p className="font-semibold text-navy-900">{review.name}</p>
                                        <p className="text-sm text-gray-500">{review.date}</p>
                                    </div>
                                    <svg className="w-6 h-6 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* More Reviews Button */}
                    <div className="text-center">
                        <a
                            href="https://www.google.com/search?q=naci+ert%C3%BCrk&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E7exarXoT09s3BC_O332bobDXJMJFfJ7eymZMH_568y9nrdjNCnx-nsUP7nxyj7VnU7_5kM%3D&uds=AOm0WdEFHW7pnQtlLXYOsgWflQlzZVbsMX6nLosQbDRFXj0gxi_rl9gT06Xz2J5tqnLIgsiboZAa_njU_JfN0Ivb1w3ijaJaKFG8vHVOUdhEtJJbCYPrRpQ"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-navy-900 text-white font-semibold rounded-sm hover:bg-navy-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Daha Fazla Yorum
                        </a>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
