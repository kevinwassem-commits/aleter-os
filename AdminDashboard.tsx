import React, { useState } from 'react';
import { Product } from '../types';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { ContactSection } from '../components/Contact';
import { Footer } from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { FadeInSection } from '../components/ui/FadeInSection';
import { Search } from 'lucide-react';

const CatalogSection = ({ products }: { products: Product[] }) => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const categories = ["Todos", "Terços", "Dezenas", "Pulseiras", "Infantil"];

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "Todos" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="produtos" className="py-24 bg-[#fdf9f5] scroll-mt-28">
      <div className="container mx-auto px-6">
        <FadeInSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#3d3126] mb-6">Nosso Catálogo</h2>
          <p className="text-[#594a3c] text-lg max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Explore nossa coleção de peças exclusivas, cuidadosamente selecionadas para trazer elegância e conforto ao seu lar.
          </p>
          
          {/* Barra de Busca */}
          <div className="max-w-md mx-auto mb-8 md:mb-10 relative">
             <input
                id="catalog-search-input"
                type="text"
                placeholder="O que você procura?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3 bg-white border border-[#e1c9a9]/50 rounded-full text-[#3d3126] placeholder-[#8c7b6d] focus:outline-none focus:ring-2 focus:ring-[#e1c9a9] focus:border-transparent shadow-sm transition-all text-sm md:text-base"
             />
             <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#c5a684]" size={20} />
          </div>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 md:px-8 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#dcc8b0] text-[#3d3126] shadow-sm'
                    : 'bg-[#f0ece6] text-[#8c7b6d] hover:bg-[#e6dfd7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map(product => (
            <ProductCard 
                key={product.id} 
                product={product} 
                onClick={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
           <div className="text-center py-12">
               <div className="inline-block p-4 rounded-full bg-[#fbf7f2] mb-4">
                   <Search size={32} className="text-[#dcc8b0]" />
               </div>
               <p className="text-[#8c7b6d] text-lg font-light">
                   {searchTerm 
                     ? `Nenhum resultado encontrado para "${searchTerm}"`
                     : "Nenhum produto encontrado nesta categoria."}
               </p>
               {searchTerm && (
                   <button 
                    onClick={() => setSearchTerm("")}
                    className="mt-4 text-[#3d3126] underline hover:text-[#e1c9a9] transition-colors"
                   >
                       Limpar busca
                   </button>
               )}
           </div>
        )}

        {filteredProducts.length > 0 && (
            <div className="text-center mt-20">
            <button className="border border-[#3d3126] text-[#3d3126] px-12 py-4 text-xs uppercase tracking-widest hover:bg-[#3d3126] hover:text-white transition-all duration-300">
                Ver Todos os Produtos
            </button>
            </div>
        )}
      </div>

      {selectedProduct && (
        <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
};

export const HomePage = ({ products }: { products: Product[] }) => {
  return (
    <div className="font-sans text-[#3d3126] antialiased">
      <Header products={products} />
      <main>
        <Hero />
        <CatalogSection products={products} />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};