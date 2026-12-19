const testimonials = [
  {
    quote:
      'Suasananya sangat tenang dan pencahayaan paginya membuat betah membaca. Crème Brûlée Latte-nya memiliki rasa karamel yang pas dan tidak terlalu manis.',
    initials: 'NA',
    name: 'Nadia A.',
    role: 'Pengunjung Pagi',
  },
  {
    quote:
      'Interiornya bersih dan rapi, cocok untuk bekerja dengan fokus. Iced Oat Café Latte selalu menjadi pilihan aman setiap kali berkunjung ke sini.',
    initials: 'RP',
    name: 'Raka P.',
    role: 'Pekerja Lepas',
  },
  {
    quote:
      'Baru mencoba Crème Caramel Espresso Latte dan langsung suka. Sentuhan karamel artisan dan susu gandumnya terasa lembut berpadu dengan kopi yang seimbang.',
    initials: 'SM',
    name: 'Sinta M.',
    role: 'Pecinta Kopi Susu',
  },
]

export default function Testimoni() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title" id="testimoni">
      <div className="page-container testimonials-container">
        <div className="testimonials-heading">
          <span className="eyebrow">Testimoni Simulasi</span>
          <span className="testimonials-kicker">Cerita Pelanggan</span>
          <h2 id="testimonials-title">Kesan Hangat Dari Meja Kami</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.initials}>
              <p className="testimonial-quote">“{testimonial.quote}”</p>
              <footer className="testimonial-author">
                <span className="testimonial-initials" aria-hidden="true">
                  {testimonial.initials}
                </span>
                <span className="testimonial-author-copy">
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-role">{testimonial.role}</span>
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
