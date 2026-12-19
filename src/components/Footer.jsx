const footerLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Promo', href: '#promo' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#beranda">MÉLORIVE</a>
            <p>
              Kedai kopi spesialti dengan nuansa kafe modern yang mengutamakan kualitas seduhan,
              kenyamanan ruang, dan kehangatan pelayanan.
            </p>
          </div>

          <nav className="footer-navigation" aria-label="Navigasi footer">
            <span className="footer-label">Navigasi</span>
            {footerLinks.map((link) => (
              <a href={link.href} key={link.href}>{link.label}</a>
            ))}
          </nav>

          <div className="footer-contact">
            <span className="footer-label">Kontak &amp; Sosial Media</span>
            <p>halo@melorive.example</p>
            <p>+62 812-0000-0000</p>
            <div className="social-labels" aria-label="Sosial media">
              <span>Instagram</span><span aria-hidden="true">·</span>
              <span>TikTok</span><span aria-hidden="true">·</span>
              <span>WhatsApp</span>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <p>© 2026 MÉLORIVE Coffee. Seluruh hak cipta dilindungi.</p>
          <p>Jakarta Selatan · Specialty Coffee</p>
        </div>
      </div>
    </footer>
  )
}
