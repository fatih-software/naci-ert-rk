import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-navy-900 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto flex items-center justify-between py-5 px-4">
        <Link href="/" className="text-2xl font-serif font-bold tracking-wide">
          <span className="text-white">Av. </span><span className="text-gold-500">Naci Ertürk</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-sm font-medium hover:text-gold-500 transition-colors">ANA SAYFA</Link>
          <Link href="/hakkimizda" className="text-sm font-medium hover:text-gold-500 transition-colors">HAKKIMIZDA</Link>
          <Link href="/hizmetler" className="text-sm font-medium hover:text-gold-500 transition-colors">HİZMETLER</Link>
          <Link href="/iletisim" className="px-5 py-2 bg-gold-500 text-white text-sm font-semibold rounded-sm hover:bg-gold-600 transition-colors">
            İLETİŞİM
          </Link>
        </div>
      </nav>

      {/* Animated Gold Line */}
      <div className="h-[3px] w-full bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400 to-transparent animate-shimmer w-[200%] -left-full"></div>
      </div>
    </header>
  );
}
