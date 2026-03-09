import React from 'react';
import { motion } from 'framer-motion';

const InstagramGallery: React.FC = () => {
    const posts = [
        "https://www.instagram.com/p/DNyxebn4iLz/embed",
        "https://www.instagram.com/p/DR-981MkVW0/embed",
        "https://www.instagram.com/p/DSbUuC2EYwL/embed",
        "https://www.instagram.com/p/DSJMcpnkUel/embed"
    ];

    return (
        <section className="py-24 bg-brand-cream relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif text-brand-black mb-4">
                        Síguenos en <span className="italic font-light">Instagram</span>
                    </h2>
                    <p className="text-gray-500 font-light tracking-wide">
                        Conoce más de cerca nuestras fragancias y la experiencia AURA'S
                    </p>
                    <a
                        href="https://www.instagram.com/aurasscr/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-6 px-6 py-2 border border-brand-black text-brand-black hover:bg-brand-black hover:text-white transition-colors uppercase tracking-widest text-xs"
                    >
                        @aurasscr
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {posts.map((url, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white p-2 shadow-lg group relative overflow-hidden"
                        >
                            <div className="aspect-[4/5] relative w-full h-full overflow-hidden bg-gray-50 flex items-center justify-center">
                                <iframe
                                    src={url}
                                    className="w-full h-[115%] absolute top-[-5%]"
                                    frameBorder="0"
                                    scrolling="no"
                                    allowTransparency={true}
                                ></iframe>
                            </div>
                            {/* Decorative frame */}
                            <div className="absolute inset-0 border border-brand-black/0 group-hover:border-brand-gold/40 transition-colors duration-500 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Elegant Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 blur-3xl rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        </section>
    );
};

export default InstagramGallery;
