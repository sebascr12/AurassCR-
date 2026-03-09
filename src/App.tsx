import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import About from './components/About';
import InstagramGallery from './components/InstagramGallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-white font-sans text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Catalog />
        <InstagramGallery />
      </main>

      <Footer />
    </div>
  );
}

export default App;
