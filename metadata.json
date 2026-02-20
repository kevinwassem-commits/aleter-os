import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { Product, INITIAL_PRODUCTS } from './types';

const App: React.FC = () => {
  // Inicializa o estado: Tenta ler do 'banco de dados' local (localStorage)
  // Se não existir nada salvo, usa a lista inicial (INITIAL_PRODUCTS)
  const [products, setProducts] = useState<Product[]>(() => {
    const savedData = localStorage.getItem('ale_tercos_db');
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Efeito colateral: Sempre que a lista de produtos mudar, salva no localStorage
  // Isso simula o "Salvar no Banco de Dados"
  useEffect(() => {
    try {
      localStorage.setItem('ale_tercos_db', JSON.stringify(products));
    } catch (e) {
      console.error("Erro ao salvar no LocalStorage:", e);
      alert("⚠️ Atenção: Limite de armazenamento do navegador atingido.\n\nProvavelmente você está salvando muitas fotos. Tente excluir alguns produtos antigos ou usar fotos menores.");
    }
  }, [products]);

  const saveProduct = (product: Product) => {
    setProducts(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        // Atualiza produto existente
        return prev.map(p => p.id === product.id ? product : p);
      }
      // Cria novo produto
      return [...prev, product];
    });
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => String(p.id) !== String(id)));
  };

  // Função utilitária para "Resetar" o banco de dados (útil para testes)
  const resetDatabase = () => {
    if (confirm("Isso apagará todas as suas alterações e restaurará os produtos originais. Continuar?")) {
      setProducts(INITIAL_PRODUCTS);
    }
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage products={products} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/admin" 
          element={
            <div className="relative">
              <AdminDashboard 
                  products={products} 
                  onSave={saveProduct} 
                  onDelete={deleteProduct} 
              />
              {/* Botão discreto no rodapé do admin para resetar dados se necessário */}
              <div className="fixed bottom-4 left-4 z-50 opacity-50 hover:opacity-100">
                <button 
                  onClick={resetDatabase}
                  className="text-[10px] text-red-400 border border-red-200 px-2 py-1 rounded bg-white hover:bg-red-50"
                >
                  Resetar Dados Originais
                </button>
              </div>
            </div>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;