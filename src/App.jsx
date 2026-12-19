import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import Promo from './components/Promo.jsx'
import TentangKami from './components/TentangKami.jsx'
import Testimoni from './components/Testimoni.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Promo />
        <TentangKami />
        <Testimoni />
      </main>
      <Footer />
    </>
  )
}
