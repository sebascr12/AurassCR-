import React, { useState } from 'react';
import ProductCard, { type Perfume } from './ProductCard';
import perfumesData from '../data/perfumes.json';

const categories = ['Todos', 'Diseñador', 'Árabe', 'Nicho'];

const Catalog: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('Todos');
    const perfumes: Perfume[] = perfumesData;

    const filteredPerfumes = activeFilter === 'Todos'
        ? perfumes
        : perfumes.filter(p => p.category === activeFilter);

    return (
        <section id="catalog" className="bg-brand-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-serif font-bold tracking-tight text-brand-black sm:text-4xl uppercase">
                            Colecciones Selectas
                        </h2>
                        <p className="mt-4 max-w-2xl text-lg text-gray-500">
                            Filtra y descubre la fragancia que se adapta a tu estilo personal y presupuesto.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 border-b border-gray-200 pb-8 w-full">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-6 py-2 text-sm font-medium uppercase tracking-widest transition-colors
                  ${activeFilter === category
                                        ? 'border-b-2 border-brand-gold text-brand-black'
                                        : 'text-gray-500 hover:text-brand-black'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-12">
                    {filteredPerfumes.map(perfume => (
                        <ProductCard key={perfume.id} perfume={perfume} />
                    ))}
                </div>

                {filteredPerfumes.length === 0 && (
                    <div className="text-center py-20 text-gray-500 font-serif italic text-lg">
                        No hay fragancias disponibles en esta categoría por el momento.
                    </div>
                )}
            </div>
        </section>
    );
};

export default Catalog;
