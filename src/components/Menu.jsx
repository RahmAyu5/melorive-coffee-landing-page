import cremeBruleeImage from '../assets/images/creme-brulee-latte.png'
import espressoImage from '../assets/images/double-espresso-classique.png'
import icedOatLatteImage from '../assets/images/iced-oat-cafe-latte.jpeg'

const otherDrinks = [
  {
    name: 'Café Crème Classique',
    description: 'Espresso panggang medium dengan susu hangat bertekstur halus.',
    price: 'Rp 35.000',
  },
  {
    name: 'Caramel Sea Salt Iced Latte',
    description: 'Espresso dingin dengan karamel gurih lembut dan susu gandum.',
    price: 'Rp 40.000',
  },
  {
    name: 'Long Black Single Origin',
    description: 'Seduhan bersih biji arabika pilihan dengan aroma bunga dan sitrus.',
    price: 'Rp 30.000',
  },
  {
    name: 'Ceremonial Matcha Oat',
    description: 'Teh hijau Uji pilihan dikocok halus bersama susu gandum dingin.',
    price: 'Rp 40.000',
  },
  {
    name: 'Roasted Hojicha Latte',
    description: 'Teh hijau panggang beraroma hangat dengan manis alami yang ringan.',
    price: 'Rp 38.000',
  },
  {
    name: 'Valrhona Dark Chocolate',
    description: 'Cokelat hitam pekat bergaya Prancis, nikmat disajikan hangat atau dingin.',
    price: 'Rp 42.000',
  },
]


export default function Menu() {
  return (
    <section className="menu-section section-space" id="menu">
      <div className="page-container">
        <div className="section-heading menu-heading">
          <div>
            <span className="eyebrow">Best Seller Bulan Ini</span>
            <h2>3 Minuman Paling Diminati</h2>
          </div>
          <p>
            Tiga racikan terfavorit pelanggan bulan ini, dilengkapi pilihan kopi dan non-kopi
            lainnya di bawah.
          </p>
        </div>

        <div className="featured-menu-grid">
          <article className="menu-feature-card">
            <div className="menu-card-meta">
              <span className="badge">Best Seller #1 · Signature</span>
            </div>
            <div className="featured-product-image">
              <img
                className="product-image"
                src={cremeBruleeImage}
                alt="Crème Brûlée Latte dalam double-wall paper cup khas MÉLORIVE"
                width="1024"
                height="1024"
              />
            </div>
            <div className="menu-card-copy">
              <h3>Crème Brûlée Latte</h3>
              <p>Racikan khas MÉLORIVE dengan espresso lembut, susu vanila hangat, dan lapisan karamel tipis yang renyah.</p>
              <span className="price-chip price-chip-small">Rp 42.000</span>
            </div>
          </article>

          <div className="secondary-feature-list">
            <article className="menu-side-card">
              <img
                className="product-image side-product-image"
                src={icedOatLatteImage}
                alt="Iced Oat Cafe Latte"
                width="1024"
                height="1024"
              />
              <div className="menu-side-copy">
                <span className="eyebrow eyebrow-muted">Best Seller #2 · Iced Coffee</span>
                <h3>Iced Oat Café Latte</h3>
                <p>Paduan espresso lembut dengan susu gandum dingin yang ringan dan menyegarkan.</p>
                <span className="price-chip price-chip-small">Rp 38.000</span>
              </div>
            </article>

            <article className="menu-side-card">
              <img
                className="product-image side-product-image"
                src={espressoImage}
                alt="Double Espresso Classique dalam double-wall paper cup mini khas MÉLORIVE"
                width="1024"
                height="1024"
              />
              <div className="menu-side-copy">
                <span className="eyebrow eyebrow-muted">Best Seller #3 · Espresso</span>
                <h3>Double Espresso Classique</h3>
                <p>Ekstraksi ganda biji arabika panggang medium dengan sentuhan cokelat hitam.</p>
                <span className="price-chip price-chip-small">Rp 32.000</span>
              </div>
            </article>
          </div>
        </div>

        <div className="other-menu-panel">
          <div className="other-menu-heading">
            <h3>Minuman Lainnya</h3>
            <span>Tersedia Hangat &amp; Dingin</span>
          </div>
          <div className="other-menu-grid">
            {otherDrinks.map((drink) => (
              <article className="other-menu-item" key={drink.name}>
                <div>
                  <h4>{drink.name}</h4>
                  <p>{drink.description}</p>
                </div>
                <span className="price-chip price-chip-small">{drink.price}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
