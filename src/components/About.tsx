import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <section id="about" className="py-24 bg-brand-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Brand Story Editorial Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm font-serif tracking-[0.3em] font-semibold text-brand-gold uppercase mb-6">Nuestra Esencia</h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-brand-black leading-tight mb-8">
                            Transformando el lujo <br /> en una experiencia
                        </h3>
                        <div className="space-y-6 text-gray-500 font-light text-lg leading-relaxed">
                            <p>
                                <span className="font-serif text-brand-black font-semibold tracking-wider">AURA'S</span> nació para ofrecer perfumes y colonias premium a precios justos, con entrega rápida y atención personalizada.
                            </p>
                            <p>
                                Sabemos que un aroma puede transformar tu día, dejar una huella imborrable y queremos que descubras el tuyo con nosotros.
                            </p>
                            <p className="border-l-2 border-brand-gold pl-6 py-2 italic text-gray-600 bg-gray-50">
                                Elegir un perfume no siempre es fácil, especialmente si no conoces mucho sobre fragancias. En Aura's te guiamos paso a paso para encontrar el aroma que mejor refleja tu estilo y personalidad.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[600px] w-full hidden md:block"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop"
                            alt="Esencia Auras"
                            className="w-full h-full object-cover object-center shadow-2xl"
                        />
                        {/* Decorative Box */}
                        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-cream border border-brand-black/10 -z-10"></div>
                        <div className="absolute -top-8 -right-8 w-32 h-32 border border-brand-gold/30 bg-brand-white -z-10"></div>
                    </motion.div>
                </div>

                {/* Founders Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-brand-black text-brand-white mt-16 relative overflow-hidden shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row items-stretch">
                        {/* Founder Image */}
                        <div className="w-full md:w-5/12 relative min-h-[400px]">
                            {/* Imagen de Unsplash elegante en blanco y negro para dar ese toque premium */}
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&grayscale=true"
                                alt="Fundadores de AURA'S"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            {/* Overlay oscuro para integrar la foto */}
                            <div className="absolute inset-0 bg-brand-black/30 mix-blend-multiply"></div>
                        </div>

                        {/* Founder Content */}
                        <div className="w-full md:w-7/12 p-12 lg:p-20 flex flex-col justify-center relative">
                            {/* Watermark Logo in background */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full text-white/[0.03] flex items-center justify-center font-serif text-[12rem] tracking-tighter select-none pointer-events-none z-0">
                                A'S
                            </div>

                            <div className="relative z-10">
                                <h4 className="text-sm font-serif tracking-[0.2em] text-brand-gold uppercase mb-4">La Dirección</h4>
                                <h3 className="text-3xl font-serif mb-8 text-white font-light">
                                    Nuestros Fundadores
                                </h3>
                                <p className="text-gray-300 font-light text-lg mb-8 italic leading-relaxed">
                                    "Nuestra misión es acercar el lujo de la perfumería internacional a Costa Rica, garantizando siempre la máxima calidad, originalidad y exclusividad en cada botella seleccionada. Queremos que cada cliente encuentre su firma olfativa."
                                </p>
                                <div className="flex items-center gap-4 border-t border-gray-800 pt-6">
                                    {/* Placeholder Logo / Firma */}
                                    <div className="font-serif tracking-widest text-xl opacity-80 cursor-default">
                                        Fundadores de AURA'S
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.02] flex justify-end items-start -translate-y-20">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-[1000px] h-[1000px] text-brand-black fill-current">
                    <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,87.9,-1.2C85.7,13.9,78.8,27.8,70.5,40.1C62.2,52.4,52.6,63.2,40.4,70.6C28.2,78,14.1,82,0.1,81.8C-13.9,81.7,-27.8,77.4,-39.8,69.7C-51.8,62,-61.9,50.8,-70.7,37.8C-79.5,24.8,-87,10,-88.2,-5.4C-89.4,-20.8,-84.3,-36.8,-74.6,-48.5C-64.9,-60.2,-50.5,-67.7,-36.8,-75C-23.1,-82.3,-11.5,-89.4,2.2,-93.2C15.9,-97.1,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
                </svg>
            </div>
        </section>
    );
};

export default About;
