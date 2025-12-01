import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
    return (
        <section className="py-20 bg-navy-900 text-white relative overflow-hidden">
            <ScrollReveal>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        <span className="text-white">Hukuki Sorunlarınız İçin </span><span className="text-gold-500">Profesyonel Destek</span><span className="text-white"> Alın</span>
                    </h2>
                    <p className="text-white text-lg mb-10 max-w-2xl mx-auto">
                        Vakit kaybetmeden uzman avukatımızla görüşün. Randevunuzu hemen oluşturun.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/iletisim" className="btn-primary bg-gold-500 hover:bg-gold-600 text-white border-none text-lg px-10">
                            Randevu Al
                        </Link>
                        <a href="tel:+905079569855" className="btn-primary bg-gold-500 hover:bg-gold-600 text-white border-none text-lg px-10">
                            Bizi Arayın
                        </a>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}

