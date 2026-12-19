import aboutCafe from '../assets/images/about-cafe.jpeg'

export default function TentangKami() {
  return (
    <section className="about-section section-space" id="tentang-kami">
      <div className="page-container about-layout">
        <div className="about-copy">
          <span className="eyebrow">Tentang Kami</span>
          <h2>Ruang Tenang Bergaya Kafe Modern</h2>
          <p className="lead-copy">
            Terinspirasi dari kehangatan kedai kopi independen bergaya Prancis, MÉLORIVE hadir
            sebagai ruang singgah yang lapang dan menenangkan. Kami memadukan penyeduhan kopi yang
            cermat dengan suasana interior bernuansa putih dan krem yang nyaman untuk berbincang
            atau menikmati waktu sendiri.
          </p>

          <div className="about-details">
            <div className="about-detail">
              <span className="detail-mark material-symbols-outlined" aria-hidden="true">location_on</span>
              <div>
                <span className="detail-label">Alamat Kedai</span>
                <p>Jl. Kemang Raya No. XX, Jakarta Selatan</p>
              </div>
            </div>
            <div className="about-detail">
              <span className="detail-mark material-symbols-outlined" aria-hidden="true">schedule</span>
              <div>
                <span className="detail-label">Jam Operasional</span>
                <p>Setiap Hari · 08.00 – 21.00 WIB</p>
              </div>
            </div>
          </div>

          <div className="map-callout">
            <span className="map-mark material-symbols-outlined" aria-hidden="true">map</span>
            <div className="map-copy">
              <strong>Peta Lokasi MÉLORIVE</strong>
              <span>Area parkir tersedia di halaman depan</span>
            </div>
            <a className="button button-primary map-button" href="#tentang-kami">Kunjungi Kami</a>
          </div>
        </div>

        <img
          className="image-placeholder about-image-placeholder"
          src={aboutCafe}
          alt="Interior kafe MÉLORIVE"
          style={{ objectFit: 'cover' }}
        />
      </div>
    </section>
  )
}
