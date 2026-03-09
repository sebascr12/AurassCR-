import React from 'react';
import { motion, type Variants } from 'framer-motion';

const Hero: React.FC = () => {
    // Animaciones para que el texto entre suavemente
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
        },
    };

    const imageVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 1.2, ease: "easeOut" },
        },
    };

    return (
        <div className="relative bg-brand-white pt-20 overflow-hidden min-h-screen flex items-center">
            {/* Elemento decorativo de fondo simulando el humo del logo */}
            <div className="absolute top-0 right-0 w-[800px] h-[1000px] bg-gradient-to-br from-gray-100 to-transparent rounded-full blur-3xl opacity-50 -translate-y-1/4 translate-x-1/4 z-0 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-brand-gold/10 to-transparent rounded-full blur-3xl opacity-40 translate-y-1/4 -translate-x-1/4 z-0 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

                    {/* Sección de Texto Principal */}
                    <motion.div
                        className="w-full lg:w-5/12 order-2 lg:order-1"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl tracking-normal font-serif text-brand-black sm:text-6xl md:text-7xl leading-tight"
                        >
                            <span className="block font-light">Encuentra tu</span>
                            <span className="block text-brand-black italic mt-1 relative z-10">
                                esencia perfecta
                                {/* Subrayado decorativo */}
                                <span className="absolute bottom-1 lg:bottom-2 left-0 w-full h-3 bg-brand-gold/20 -z-10"></span>
                            </span>
                        </motion.h1>

                        <motion.div variants={itemVariants} className="w-16 h-[1px] bg-brand-black my-8"></motion.div>

                        <motion.p
                            variants={itemVariants}
                            className="text-base text-gray-500 sm:text-lg font-light leading-relaxed mb-10 text-justify"
                        >
                            Descubre nuestra exclusiva selección de perfumes de diseñador, árabes y nicho. Una experiencia olfativa diseñada para aquellos que aprecian el verdadero lujo, la distinción y el misterio en cada gota.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex items-center gap-6">
                            <a href="#catalog" className="group relative flex items-center justify-center px-8 py-4 border-2 border-brand-black text-sm font-medium text-brand-black hover:text-white overflow-hidden transition-colors uppercase tracking-[0.2em]">
                                <span className="absolute inset-0 bg-brand-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out z-0"></span>
                                <span className="relative z-10">Explorar Colección</span>
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Sección de Imágenes Asimétrica */}
                    <motion.div
                        className="w-full lg:w-7/12 order-1 lg:order-2 relative h-[500px] sm:h-[600px]"
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* El humo o logo sutil puede ir aquí como fondo de la composición */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full text-brand-black/5 flex items-center justify-center font-serif text-[10rem] sm:text-[15rem] tracking-tighter select-none pointer-events-none z-0">
                            A'S
                        </div>

                        {/* Imagen Principal superpuesta */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="absolute right-0 top-0 w-3/4 sm:w-2/3 h-4/5 z-20"
                        >
                            <img
                                className="w-full h-full object-cover rounded-none shadow-2xl"
                                src="https://images.unsplash.com/photo-1622618991746-fe6004db3a47?q=80&w=1954&auto=format&fit=crop"
                                alt="Perfumes exclusivos elegantes"
                            />
                            {/* Borde desplazado elegante */}
                            <div className="absolute -inset-4 border border-brand-black/20 z-[-1] pointer-events-none mt-8 ml-8"></div>
                        </motion.div>

                        {/* Imagen Secundaria más pequeña (estilo editorial) */}
                        <motion.div
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.6 }}
                            className="absolute left-0 bottom-0 w-1/2 sm:w-5/12 h-3/5 z-30 shadow-xl hidden sm:block"
                        >
                            <img
                                className="w-full h-full object-cover select-none"
                                src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1940&auto=format&fit=crop"
                                alt="Detalle de esencia"
                            />
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Hero;
