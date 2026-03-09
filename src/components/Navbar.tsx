import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="fixed w-full bg-brand-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <span className="text-2xl font-serif font-bold tracking-widest text-brand-black uppercase">
                            Aurasscr
                        </span>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                        <a href="#" className="text-brand-black hover:text-brand-gold px-3 py-2 text-sm font-medium tracking-wide transition-colors">Inicio</a>
                        <a href="#catalog" className="text-brand-black hover:text-brand-gold px-3 py-2 text-sm font-medium tracking-wide transition-colors">Catálogo</a>
                        <a href="#about" className="text-brand-black hover:text-brand-gold px-3 py-2 text-sm font-medium tracking-wide transition-colors">Nosotros</a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
