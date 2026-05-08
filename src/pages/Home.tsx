import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Stats from '../components/Stats';
import MenuSection from '../components/MenuSection';
import Parallax from '../components/Parallax';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <MenuSection />
      <Parallax />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
