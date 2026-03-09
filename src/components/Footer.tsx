import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-black text-brand-white pt-20 pb-10 border-t border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2">
                        <img
                            src="/logo.png"
                            alt="AURA'S Logo"
                            className="h-16 w-auto mb-6 invert opacity-90"
                            onError={(e) => {
                                // Fallback a texto si no encuentra el logo
                                (e.target as HTMLImageElement).style.display = 'none';
                                const parent = (e.target as HTMLImageElement).parentElement;
                                if (parent) {
                                    const span = document.createElement('span');
                                    span.className = "text-3xl font-serif tracking-[0.2em] font-light";
                                    span.innerText = "AURA'S";
                                    parent.appendChild(span);
                                }
                            }}
                        />
                        <p className="text-gray-400 font-light leading-relaxed max-w-sm text-sm">
                            Elevando la experiencia olfativa en Costa Rica. Perfumería exclusiva, seleccionada para quienes buscan el verdadero lujo y distinción en cada detalle.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-serif tracking-widest uppercase mb-6 text-brand-gold">Explorar</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-light">Inicio</a></li>
                            <li><a href="#catalog" className="text-gray-400 hover:text-white transition-colors text-sm font-light">Catálogo</a></li>
                            <li><a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm font-light">Nuestra Esencia</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-serif tracking-widest uppercase mb-6 text-brand-gold">Contacto</h4>
                        <ul className="space-y-4 text-sm font-light text-gray-400">
                            <li>San José, Costa Rica</li>
                            <li>Envíos a todo el país</li>
                            <li><a href="https://www.instagram.com/aurasscr/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">@aurasscr</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs font-light tracking-wide">
                        &copy; {new Date().getFullYear()} AURA'S Boutique. Todos los derechos reservados.
                    </p>
                    <div className="flex space-x-6 text-xs text-gray-500 font-light">
                        <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
                        <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
