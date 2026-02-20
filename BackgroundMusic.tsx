import React from 'react';
import { ShoppingBag, Menu, X, Instagram, Facebook, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf9f5]">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-[#e1c9a9]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                <ShoppingBag className="h-8 w-8 text-[#e1c9a9]" />
                <span className="font-serif font-bold text-xl text-[#594031]">Ale Terços</span>
              </Link>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-[#594031] hover:text-[#e1c9a9] px-3 py-2 rounded-md text-sm font-medium transition-colors">Início</Link>
              <Link to="/#catalogo" className="text-[#594031] hover:text-[#e1c9a9] px-3 py-2 rounded-md text-sm font-medium transition-colors">Catálogo</Link>
              <Link to="/admin" className="text-white bg-[#594031] hover:bg-[#4a3627] px-4 py-2 rounded-md text-sm font-medium transition-colors">Área Admin</Link>
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#594031] hover:text-[#e1c9a9] p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#e1c9a9]/20">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-[#594031] hover:text-[#e1c9a9] hover:bg-[#fdf9f5]">Início</Link>
              <Link to="/#catalogo" className="block px-3 py-2 rounded-md text-base font-medium text-[#594031] hover:text-[#e1c9a9] hover:bg-[#fdf9f5]">Catálogo</Link>
              <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-[#594031] font-bold hover:bg-[#fdf9f5]">Área Admin</Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#3b2e25] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-[#e1c9a9]">Ale Terços</h3>
              <p className="text-[#dcc8b0]/80 text-sm">
                Seu catálogo virtual premium. Qualidade e excelência em cada produto.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-[#e1c9a9]">Contato</h3>
              <div className="space-y-2 text-[#dcc8b0]/80 text-sm">
                <p className="flex items-center gap-2"><Phone size={16}/> (47) 99605-7445</p>
                <p>contato@aletercos.com.br</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-[#e1c9a9]">Redes Sociais</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-[#dcc8b0]/80 hover:text-[#e1c9a9] transition-colors"><Instagram size={24} /></a>
                <a href="#" className="text-[#dcc8b0]/80 hover:text-[#e1c9a9] transition-colors"><Facebook size={24} /></a>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-[#e1c9a9]/10 pt-8 text-center text-sm text-[#dcc8b0]/60">
            &copy; 2024 Ale Terços. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;