import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative bg-navy-900 text-white overflow-hidden">
            {/* Background Pattern/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-slate-900 z-0"></div>

            {/* Justice Scales Background Image - centered and subtle */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/ticaret-hukuku.png"
                    alt="Legal Background"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/70 to-navy-900/90"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 lg:py-40">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="inline-block py-2 px-4 rounded-full bg-gold-500/20 text-gold-400 text-sm font-semibold tracking-wider mb-6 border border-gold-500/40 backdrop-blur-sm animate-fade-in">
                        PROFESYONEL HUKUKİ DANIŞMANLIK
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-serif animate-fade-in-up !text-white !drop-shadow-2xl">
                        Adalet ve Güven İçin <br />
                        <span className="text-gold-400 drop-shadow-lg">Yanınızdayız</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in-up animation-delay-200 drop-shadow-lg">
                        Karmaşık hukuki süreçlerde deneyimli kadromuzla size rehberlik ediyor, haklarınızı en güçlü şekilde savunuyoruz.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
                        <Link href="/iletisim" className="btn-primary bg-gold-500 hover:bg-gold-600 text-white border-none shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                            İletişime Geçin
                        </Link>
                        <Link href="/hizmetler" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-navy-900 bg-white border-2 border-white rounded-sm hover:bg-transparent hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
                            Hizmetlerimiz
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

