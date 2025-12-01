import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 pt-16 pb-8 border-t border-navy-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="!text-gold-600 text-2xl font-serif font-bold mb-6">
              Naci Ertürk
            </h3>

            <p className="text-sm leading-relaxed mb-6">
              Hukuki süreçlerinizde güvenilir çözüm ortağınız. Profesyonel yaklaşım ve etik değerlerle haklarınızı savunuyoruz.
            </p>
            <div className="flex space-x-4">
              {/* Instagram Link */}
              <a
                href="https://www.instagram.com/av.nacierturk?igsh=MWpna3M4dnYxdndhdA=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-navy-800 rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors cursor-pointer group"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="!text-white font-bold text-lg mb-6">Hızlı Bağlantılar</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-gold-500 transition-colors">Ana Sayfa</Link></li>
              <li><Link href="/hakkimizda" className="hover:text-gold-500 transition-colors">Hakkımızda</Link></li>
              <li><Link href="/hizmetler" className="hover:text-gold-500 transition-colors">Hizmetlerimiz</Link></li>
              <li><Link href="/iletisim" className="hover:text-gold-500 transition-colors">İletişim</Link></li>
              <li><Link href="/kvkk" className="hover:text-gold-500 transition-colors">KVKK</Link></li>
              <li><Link href="/gizlilik-politikasi" className="hover:text-gold-500 transition-colors">Gizlilik Politikası</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="!text-white font-bold text-lg mb-6">Uzmanlık Alanları</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/hizmetler/ceza-hukuku" className="hover:text-gold-500 transition-colors">Ceza Hukuku</Link></li>
              <li><Link href="/hizmetler/aile-hukuku" className="hover:text-gold-500 transition-colors">Aile Hukuku</Link></li>
              <li><Link href="/hizmetler/ticaret-hukuku" className="hover:text-gold-500 transition-colors">Ticaret Hukuku</Link></li>
              <li><Link href="/hizmetler/miras-hukuku" className="hover:text-gold-500 transition-colors">Miras Hukuku</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="!text-white font-bold text-lg mb-6">İletişim</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <span className="text-gold-500 mr-3 mt-1">📍</span>
                <span>Muratpaşa, Uluyol Cd. İstanbul Tower Plaza K:5 D:22<br />Bayrampaşa / İstanbul</span>
              </li>
              <li className="flex items-center">
                <span className="text-gold-500 mr-3">📞</span>
                <a href="tel:+905079569855" className="hover:text-gold-500 transition-colors">+90 507 956 98 55</a>
              </li>
              <li className="flex items-center">
                <span className="text-gold-500 mr-3">✉️</span>
                <span>erturkhukukdanismanlik@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Naci Ertürk. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

