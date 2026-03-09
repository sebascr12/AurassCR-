import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    // Animaciones para que el texto entre suavemente
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
        },
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 1.2, ease: "easeOut" },
        },
    };

    return (
        <div className="relative bg-brand-white pt-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40">
                <div className="text-center md:text-left md:flex items-center gap-12">

                    {/* Sección de Texto */}
                    <motion.div
                        className="md:w-1/2"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h1
                            variants={itemVariants}
                            className="text-4xl tracking-tight font-serif text-brand-black sm:text-5xl md:text-6xl"
                        >
                            <span className="block xl:inline">Encuentra tu</span>{' '}
                            <span className="block text-brand-gold italic mt-2">esencia perfecta</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="mt-8 text-base text-gray-500 sm:text-lg md:text-xl max-w-xl mx-auto md:mx-0 font-light leading-relaxed"
                        >
                            Descubre nuestra exclusiva selección de perfumes de diseñador, árabes y nicho. Una experiencia olfativa diseñada para aquellos que aprecian el verdadero lujo y la distinción.
                        </motion.p>

                        <motion.div variants={itemVariants} className="mt-10 sm:flex sm:justify-center md:justify-start">
                            <div className="rounded-md shadow hover:shadow-lg transition-shadow duration-300">
                                <a href="#catalog" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium text-brand-white bg-brand-black hover:bg-gray-800 md:py-4 md:text-lg md:px-10 transition-colors uppercase tracking-widest text-sm">
                                    Explorar Colección
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Sección de Imagen */}
                    <motion.div
                        className="md:w-1/2 mt-12 md:mt-0 relative"
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <div className="relative h-64 sm:h-72 md:h-96 w-full lg:h-[500px]">
                            {/* Un bloque decorativo suave detrás */}
                            <div className="absolute -inset-4 bg-brand-gold/5 blur-2xl rounded-full z-0"></div>

                            <img
                                className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-2xl z-10"
                                src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1940&auto=format&fit=crop"
                                alt="Perfumes exclusivos elegantes"
                            />

                            {/* Marco dorado elegante sobre la imagen */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8, duration: 1 }}
                                className="absolute inset-0 border-[1px] border-brand-gold/40 m-4 rounded-sm pointer-events-none z-20"
                            ></motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Hero;
