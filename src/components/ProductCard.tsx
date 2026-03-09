import React from 'react';
import { motion } from 'framer-motion';
export interface Perfume {
    id: string;
    name: string;
    brand: string;
    category: string;
    notes: string;
    price: number;
    image: string;
}

interface ProductCardProps {
    perfume: Perfume;
}

const ProductCard: React.FC<ProductCardProps> = ({ perfume }) => {
    const onWhatsAppClick = () => {
        // Generate WhatsApp link dynamically
        // Use a dummy number or leave it empty so they can replace it.
        const phoneNumber = "50600000000"; // Costa Rica prefix
        const message = `Hola Aurasscr, me interesa consultar la disponibilidad del perfume ${perfume.name} de la línea ${perfume.category}.`;
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const formattedPrice = new Intl.NumberFormat('es-CR', {
        style: 'currency',
        currency: 'CRC',
        minimumFractionDigits: 0
    }).format(perfume.price);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="group relative bg-white p-4 transition-all hover:shadow-2xl hover:-translate-y-1 duration-500 border border-gray-100/50"
        >
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden bg-gray-50 lg:aspect-none lg:h-80 relative">
                <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                {/* Overlay Premium en hover */}
                <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/10 transition-colors duration-500 z-10 pointer-events-none"></div>
                {/* Borde interior decorativo */}
                <div className="absolute inset-2 border border-brand-white/0 group-hover:border-brand-white/50 transition-colors duration-500 z-20 pointer-events-none mix-blend-overlay"></div>
            </div>
            <div className="mt-8 flex flex-col justify-between space-y-4">
                <div className="text-center relative">
                    <p className="text-sm font-medium tracking-widest text-brand-gold uppercase">{perfume.brand}</p>
                    <h3 className="text-xl font-serif text-brand-black mt-1">
                        {perfume.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                        Notas: {perfume.notes}
                    </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <p className="text-lg font-medium text-brand-black">{formattedPrice}</p>
                    <button
                        onClick={onWhatsAppClick}
                        className="flex items-center gap-2 bg-brand-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition-colors uppercase tracking-wider group-hover:bg-brand-gold group-hover:text-black"
                    >
                        Consultar
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                        </svg>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
