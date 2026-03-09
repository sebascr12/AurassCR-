import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';

function App() {
  return (
    <div className="min-h-screen bg-brand-white font-sans text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <Catalog />
      </main>

      <footer className="bg-brand-black text-white py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-serif text-2xl tracking-widest uppercase mb-4">Aurasscr</p>
          <p className="text-gray-400 text-sm tracking-wide">
            © {new Date().getFullYear()} Aurasscr Boutique. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
