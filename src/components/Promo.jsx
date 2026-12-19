import promoImage from '../assets/images/creme-caramel-espresso-latte.jpeg'

export default function Promo() {
  return (
    <section className="promo-section section-space" id="promo">
      <div className="page-container promo-layout">
        <img
          className="image-placeholder image-placeholder-arch promo-image-placeholder"
          src={promoImage}
          alt="Crème Caramel Espresso Latte"
          style={{ objectFit: 'cover' }}
        />

        <div className="promo-copy">
          <span className="badge promo-badge">Menu Baru Musim Ini</span>
          <h2>Crème Caramel Espresso Latte</h2>
          <p className="lead-copy">
            Perpaduan segar antara espresso pilihan, susu gandum dingin yang lembut, dan saus
            karamel artisan yang kaya rasa. Dirancang untuk menghadirkan manis yang seimbang di
            setiap tegukan.
          </p>
          <div className="promo-details">
            <div>
              <span className="detail-label">Harga Spesial</span>
              <span className="promo-price">Rp 44.000</span>
            </div>
            <div>
              <span className="detail-label">Penyajian</span>
              <span>Dingin · 350 ml</span>
            </div>
          </div>
          <a className="button button-primary" href="#tentang-kami">
            Coba Sekarang <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
