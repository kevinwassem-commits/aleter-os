import React, { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Search, Filter } from 'lucide-react';

// Dados mockados (substituir pelos dados reais do usuário)
const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Smartphone Pro X', price: 'R$ 2.999,90', description: 'Alta performance e câmera de última geração.', category: 'Eletrônicos', image: 'https://picsum.photos/400/400?random=1' },
  { id: 2, name: 'Tênis Running Air', price: 'R$ 499,90', description: 'Conforto máximo para sua corrida.', category: 'Esportes', image: 'https://picsum.photos/400/400?random=2' },
  { id: 3, name: 'Relógio Smartwatch', price: 'R$ 899,00', description: 'Monitore sua saúde com estilo.', category: 'Eletrônicos', image: 'https://picsum.photos/400/400?random=3' },
  { id: 4, name: 'Cadeira Ergonomica', price: 'R$ 1.200,00', description: 'Perfeita para longas horas de trabalho.', category: 'Móveis', image: 'https://picsum.photos/400/400?random=4' },
  { id: 5, name: 'Fones Bluetooth', price: 'R$ 250,00', description: 'Som cristalino sem fios.', category: 'Eletrônicos', image: 'https://picsum.photos/400/400?random=5' },
  { id: 6, name: 'Mochila Impermeável', price: 'R$ 180,00', description: 'Segurança para seus pertences.', category: 'Acessórios', image: 'https://picsum.photos/400/400?random=6' },
];

const CatalogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [products] = useState<Product[]>(MOCK_PRODUCTS);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map(p => p.category)));
    return ['Todos', ...cats];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, products]);

  const handleProductClick = (product: Product) => {
    alert(`Detalhes de: ${product.name} (Implementar modal ou navegação)`);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <div className="bg-[#594031] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Descubra Nossos Produtos</h1>
          <p className="text-[#e1c9a9] text-lg max-w-2xl mx-auto mb-8 font-light">
            Uma seleção exclusiva preparada especialmente para você. Qualidade garantida e os melhores preços do mercado.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="O que você procura hoje?"
              className="w-full px-6 py-4 rounded-full text-[#594031] bg-[#fdf9f5] focus:outline-none focus:ring-4 focus:ring-[#e1c9a9]/50 shadow-xl placeholder-[#8c7b6d]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="absolute right-2 top-2 bg-[#e1c9a9] text-[#594031] p-2 rounded-full hover:bg-[#d4bca0] transition-colors">
              <Search size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Section */}
      <div id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center overflow-x-auto pb-2 md:pb-0 w-full md:w-auto gap-2 scrollbar-hide">
               <span className="text-[#8c7b6d] flex items-center gap-1 mr-2"><Filter size={16}/> Filtros:</span>
               {categories.map(cat => (
                 <button
                   key={cat}
                   onClick={() => setSelectedCategory(cat)}
                   className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                     selectedCategory === cat 
                       ? 'bg-[#594031] text-white border-[#594031]' 
                       : 'bg-white text-[#594031] hover:bg-[#fdf9f5] border-[#e1c9a9]/30'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
            <div className="text-sm text-[#8c7b6d]">
                Mostrando <strong>{filteredProducts.length}</strong> produtos
            </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={handleProductClick} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-[#dcc8b0] mb-4">
              <Search size={64} className="mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-[#594031]">Nenhum produto encontrado</h3>
            <p className="text-[#8c7b6d]">Tente buscar por outro termo ou categoria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CatalogPage;