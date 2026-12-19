import heroCafe from '../assets/images/hero-cafe.jpeg'

export default function Hero() {
  return (
    <section className="hero-section section-space" id="beranda">
      <div className="page-container hero-layout">
        <div className="hero-copy">
          <span className="eyebrow">Specialty Coffee</span>
          <h1>Temukan Momen Terbaik Bersama Kopi.</h1>
          <p className="lead-copy">
            Setiap cangkir di MÉLORIVE diseduh perlahan dari biji pilihan panggang artisan untuk
            menghadirkan kehangatan, aroma yang lembut, dan ketenangan di sela hari Anda.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#menu">Jelajahi Menu</a>
            <a className="button button-secondary" href="#tentang-kami">Tentang Kami</a>
          </div>
        </div>

        <img
          className="image-placeholder image-placeholder-arch hero-image-placeholder"
          src={heroCafe}
          alt="Suasana kafe MÉLORIVE"
          style={{ objectFit: 'cover' }}
        />
      </div>
    </section>
  )
}
