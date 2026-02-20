import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Logo } from '../components/ui/Logo';

export const LoginPage = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md text-center">
         <div className="mb-6 flex justify-center text-[#3d3126]">
            <Logo className="h-16 w-auto" />
         </div>
         <h2 className="text-2xl font-serif font-bold text-[#3d3126] mb-2">Área Restrita</h2>
         <p className="text-[#8c7b6d] mb-8 text-sm">Digite a senha para acessar o painel administrativo.</p>
         
         <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Senha" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0] text-center"
              autoFocus
            />
            {error && <p className="text-red-500 text-sm">Senha incorreta</p>}
            
            <button type="submit" className="w-full bg-[#3d3126] text-white py-3 rounded-lg hover:bg-[#594a3c] transition-colors">
              Entrar
            </button>
            
            <Link 
              to="/"
              className="block w-full text-sm text-[#8c7b6d] hover:text-[#3d3126] mt-4"
            >
              Voltar para o site
            </Link>
         </form>
      </div>
    </div>
  );
};