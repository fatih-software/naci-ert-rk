import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const practices = [
    {
        title: "Ceza Hukuku",
        description: "Soruşturma ve kovuşturma aşamalarında profesyonel savunma hizmeti sunuyoruz. Suç mağdurlarının temsili, ceza davalarında müdafaa ve müşteki vekilliği konularında kapsamlı destek sağlıyoruz. Her türlü ceza davasında müvekkillerimizin haklarını en iyi şekilde korumak için çalışıyoruz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
            </svg>
        ),
        slug: "ceza-hukuku",
        image: "/images/ceza-hukuku.png"
    },
    {
        title: "Aile Hukuku",
        description: "Boşanma davaları, velayet ve nafaka talepleri, mal paylaşımı konularında uzman destek sunuyoruz. Evlilik sözleşmeleri, aile içi şiddet ve nişanın bozulması gibi hassas konularda müvekkillerimize danışmanlık veriyor ve haklarını savunuyoruz. Aile içi uyuşmazlıklarda çözüm odaklı yaklaşım sergiliyoruz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
        ),
        slug: "aile-hukuku",
        image: "/images/aile-hukuku.png"
    },
    {
        title: "Ticaret Hukuku",
        description: "Şirket kuruluşu, birleşme ve devir işlemleri, ticari sözleşmelerin hazırlanması ve incelenmesi konularında hizmet veriyoruz. Ortaklık uyuşmazlıkları, ticari alacak takibi, rekabet hukuku ve şirketler arası anlaşmazlıkların çözümünde profesyonel destek sağlıyoruz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
            </svg>
        ),
        slug: "ticaret-hukuku",
        image: "/images/ticaret-hukuku.png"
    },
    {
        title: "Miras Hukuku",
        description: "Veraset ilamı işlemleri, vasiyetname düzenleme ve iptali, miras paylaşımı davaları konularında danışmanlık veriyoruz. Saklı pay talepleri, terekenin yönetimi, mirasçılık belgesi alınması ve miras hukukundan kaynaklanan tüm uyuşmazlıklarda müvekkillerimize rehberlik ediyoruz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        ),
        slug: "miras-hukuku",
        image: "/images/miras-hukuku.jpg"
    }
];

export default function PracticeAreas() {
    return (
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
            <ScrollReveal>
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Uzmanlık Alanlarımız</h2>
                        <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
                        <p className="text-gray-600 text-lg">
                            17 yıllık deneyimimizle, geniş bir yelpazede sunduğumuz hukuki hizmetlerle her türlü yasal ihtiyacınızda yanınızdayız. Her davaya özel önem vererek, müvekkillerimizin haklarını en iyi şekilde savunuyoruz.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {practices.map((practice, index) => (
                            <Link
                                key={index}
                                href={`/hizmetler/${practice.slug}`}
                                className="group relative bg-white p-8 rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500 border-t-4 border-transparent hover:border-gold-500 overflow-hidden min-h-[320px] flex flex-col"
                            >
                                {/* Background Image with Overlay - appears on hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0">
                                    <Image
                                        src={practice.image}
                                        alt={practice.title}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/85 to-navy-900/75"></div>
                                </div>

                                {/* Content */}
                                <div className="relative z-10">
                                    <div className="text-gold-500 mb-6 group-hover:scale-110 group-hover:text-gold-400 transition-all duration-300">
                                        {practice.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors duration-300">
                                        {practice.title}
                                    </h3>
                                    <p className="text-gray-600 group-hover:text-gray-100 leading-relaxed transition-colors duration-300">
                                        {practice.description}
                                    </p>
                                </div>

                                {/* Decorative corner accent */}
                                <div className="absolute bottom-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                                    <div className="absolute bottom-0 right-0 w-full h-full border-b-4 border-r-4 border-gold-500"></div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
