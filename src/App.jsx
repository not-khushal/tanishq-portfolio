import Loading from './components/ui/Loading';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Gallery from './components/sections/Gallery';
import Category from './components/sections/Category';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Footer from './components/layout/Footer';
import Cursor from './components/ui/Cursor'; // New import
import BackToTop from './components/ui/BackToTop';
import useReveal from './hooks/useReveal';

function App() {
  useReveal();
  return (
    <>

      <Loading />
      <Cursor />
      <BackToTop />
      <Header />
      <main>
        <article>
          <Hero />
          <Gallery />
          <Category />
          <About />
          <Services />
          <Portfolio />
        </article>
      </main>
      <Footer />
    </>
  );
}

export default App;