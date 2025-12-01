import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection() {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <ScrollReveal>
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Image Side */}
                        <div className="w-full lg:w-1/2 relative">
                            <div className="relative h-[500px] w-full rounded-sm overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Av. Naci Ertürk - İstanbul Üniversitesi Hukuk Fakültesi mezunu, 17 yıllık deneyimli avukat"
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            {/* Decorative Element */}
                            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-100 -z-10 rounded-sm"></div>
                            <div className="absolute -top-6 -left-6 w-48 h-48 border-2 border-gold-500/30 -z-10 rounded-sm"></div>
                        </div>

                        {/* Content Side */}
                        <div className="w-full lg:w-1/2">
                            <span className="text-gold-600 font-semibold tracking-wider uppercase text-sm mb-2 block">
                                Hakkımızda
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                                17 Yıllık Tecrübe ile <br />
                                <span className="text-navy-900">Hukuki Çözüm Ortağınız</span>
                            </h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Av. Naci Ertürk olarak, 2005 yılında İstanbul Üniversitesi Hukuk Fakültesi'nden mezun oldum. 2008 yılından beri serbest avukatlık yaparak müvekkillerime en yüksek standartlarda hukuki hizmet sunmayı ilke edindim.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında uzmanlaşmış olup, her bir davaya özel önem ve titizlikle yaklaşıyorum. Adalet arayışınızda yanınızda olmak, haklarınızı korumak ve size en doğru hukuki yolu göstermek için buradayım. Dürüstlük, şeffaflık ve profesyonellik temel değerlerimdir.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-gold-500">
                                    <h4 className="text-4xl font-bold text-gold-500 mb-2">17+</h4>
                                    <p className="text-sm text-gray-600 uppercase tracking-wide">Yıllık Tecrübe</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-gold-500">
                                    <h4 className="text-4xl font-bold text-gold-500 mb-2">2005</h4>
                                    <p className="text-sm text-gray-600 uppercase tracking-wide">İstanbul Üniversitesi</p>
                                </div>
                            </div>

                            <Link href="/hakkimizda" className="btn-secondary">
                                Daha Fazla Bilgi
                            </Link>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
