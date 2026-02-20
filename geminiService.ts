import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types';
import { Wand2, ImagePlus, Upload, X, Play, Check, Star } from 'lucide-react';
import { generateProductDescription } from '../../services/geminiService';
import { MediaItem } from '../../types';

export const AdminDashboard = ({ 
  products, 
  onSave, 
  onDelete 
}: { 
  products: Product[], 
  onSave: (p: Product) => void, 
  onDelete: (id: number) => void
}) => {
  const navigate = useNavigate();
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);

  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleEdit = (product: Product) => {
    // Migração: Se o produto não tem o campo 'media', cria a partir de 'images' e 'videoUrl'
    const media: MediaItem[] = product.media || [];
    
    if (media.length === 0) {
      if (product.images && product.images.length > 0) {
        product.images.forEach(url => {
          media.push({ type: 'image', url });
        });
      } else if (product.image) {
        media.push({ type: 'image', url: product.image });
      }
      
      if (product.videoUrl) {
        media.push({ type: 'video', url: product.videoUrl });
      }
    }

    setEditingProduct({ ...product, media });
  };

  const confirmDelete = (id: number) => {
    onDelete(id);
    setDeletingId(null);
  };

  const handleNew = () => {
    setEditingProduct({
      id: Date.now(),
      name: '',
      category: 'Terços',
      price: '',
      priceOnRequest: false,
      image: '',
      images: [],
      media: [],
      description: '',
      badge: ''
    });
  };

  const handleGenerateDescription = async () => {
    if (!editingProduct?.name || !editingProduct?.category) {
      alert("Preencha o Nome e a Categoria para gerar a descrição.");
      return;
    }
    setIsGeneratingAI(true);
    const desc = await generateProductDescription(editingProduct.name, editingProduct.category);
    setEditingProduct(prev => ({ ...prev!, description: desc }));
    setIsGeneratingAI(false);
  };

  // Função para redimensionar e comprimir a imagem
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          // Define um tamanho máximo razoável (ex: 800px de largura)
          const MAX_WIDTH = 800;
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }

          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // Comprime para JPEG com 70% de qualidade para economizar espaço
            resolve(canvas.toDataURL('image/jpeg', 0.7));
          } else {
             reject(new Error("Erro ao processar imagem"));
          }
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      try {
        setIsCompressing(true);
        const newMedia: MediaItem[] = [];
        
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const isVideo = file.type.startsWith('video/');
          
          if (isVideo) {
            // Para vídeos, limitamos o tamanho pois base64 em localStorage é limitado
            if (file.size > 2 * 1024 * 1024) { // 2MB
              alert(`O vídeo "${file.name}" é muito grande. Tente um vídeo de até 2MB ou use um link.`);
              continue;
            }
            
            const base64 = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.readAsDataURL(file);
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = error => reject(error);
            });
            newMedia.push({ type: 'video', url: base64 });
          } else {
            const compressedBase64 = await compressImage(file);
            newMedia.push({ type: 'image', url: compressedBase64 });
          }
        }
        
        setEditingProduct(prev => {
          if (!prev) return prev;
          const currentMedia = prev.media || [];
          const updatedMedia = [...currentMedia, ...newMedia];
          
          return { 
            ...prev, 
            image: prev.image || updatedMedia[0]?.url || '', 
            media: updatedMedia,
            images: updatedMedia.filter(m => m.type === 'image').map(m => m.url),
            videoUrl: updatedMedia.find(m => m.type === 'video')?.url || ''
          };
        });
      } catch (error) {
        console.error("Erro ao processar mídia", error);
        alert("Erro ao processar os arquivos. Tente arquivos menores.");
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const removeMedia = (index: number) => {
    setEditingProduct(prev => {
      if (!prev || !prev.media) return prev;
      const removedItem = prev.media[index];
      const updatedMedia = prev.media.filter((_, i) => i !== index);
      
      let newPrincipal = prev.image;
      if (removedItem.url === prev.image) {
        newPrincipal = updatedMedia[0]?.url || '';
      }

      return {
        ...prev,
        image: newPrincipal,
        media: updatedMedia,
        images: updatedMedia.filter(m => m.type === 'image').map(m => m.url),
        videoUrl: updatedMedia.find(m => m.type === 'video')?.url || ''
      };
    });
  };

  const setAsPrincipal = (index: number) => {
    setEditingProduct(prev => {
      if (!prev || !prev.media) return prev;
      const selectedMedia = prev.media[index];
      
      return {
        ...prev,
        image: selectedMedia.url,
        // Sincroniza campos legados se necessário
        videoUrl: selectedMedia.type === 'video' ? selectedMedia.url : (prev.media.find(m => m.type === 'video')?.url || '')
      };
    });
  };

  const addMediaUrl = (url: string) => {
    if (!url) return;
    const isVideo = url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com') || url.endsWith('.mp4');
    
    setEditingProduct(prev => {
      if (!prev) return prev;
      const currentMedia = prev.media || [];
      const updatedMedia = [...currentMedia, { type: isVideo ? 'video' : 'image', url }];
      return {
        ...prev,
        image: prev.image || updatedMedia[0]?.url || '',
        media: updatedMedia,
        images: updatedMedia.filter(m => m.type === 'image').map(m => m.url),
        videoUrl: updatedMedia.find(m => m.type === 'video')?.url || ''
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct && editingProduct.name) {
      const finalProduct = { ...editingProduct };
      
      // Garante que os campos legados estejam sincronizados
      if (finalProduct.media && finalProduct.media.length > 0) {
        if (!finalProduct.image) {
          finalProduct.image = finalProduct.media[0].url;
        }
        finalProduct.images = finalProduct.media.filter(m => m.type === 'image').map(m => m.url);
        finalProduct.videoUrl = finalProduct.media.find(m => m.type === 'video')?.url || '';
      }
      
      onSave(finalProduct as Product);
      setEditingProduct(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] font-sans text-[#3d3126]">
       <header className="bg-white border-b border-[#e1c9a9]/30 py-4 px-8 flex justify-between items-center sticky top-0 z-40 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#3d3126] rounded flex items-center justify-center text-white">
                <span className="font-serif font-bold text-xl">A</span>
            </div>
            <h1 className="font-serif text-2xl font-bold">Painel Administrativo</h1>
         </div>
         <div className="flex gap-4">
            <button onClick={() => navigate('/')} className="text-sm font-medium hover:text-[#dcc8b0] transition-colors">
               Ver Site
            </button>
            <button onClick={() => navigate('/login')} className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors">
               Sair
            </button>
         </div>
       </header>

       <main className="container mx-auto px-6 py-12">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-xl font-bold text-[#594a3c]">Gerenciar Produtos ({products.length})</h2>
             <button 
               onClick={handleNew}
               className="bg-[#3d3126] text-white px-6 py-3 rounded-lg hover:bg-[#594a3c] transition-colors flex items-center gap-2 shadow-md"
             >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                Novo Produto
             </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#e1c9a9]/20 overflow-x-auto">
             <table className="w-full text-left min-w-[600px]">
                <thead className="bg-[#fdf9f5] border-b border-[#e1c9a9]/20">
                   <tr>
                      <th className="p-4 font-serif text-[#3d3126]">Imagem</th>
                      <th className="p-4 font-serif text-[#3d3126]">Nome</th>
                      <th className="p-4 font-serif text-[#3d3126]">Categoria</th>
                      <th className="p-4 font-serif text-[#3d3126]">Preço</th>
                      <th className="p-4 font-serif text-[#3d3126] text-right">Ações</th>
                   </tr>
                </thead>
                <tbody>
                   {products.map(product => (
                      <tr key={product.id} className="border-b border-[#f1f1f1] hover:bg-[#fcfbf9] transition-colors">
                         <td className="p-4">
                            <img src={product.image} alt="" className="w-12 h-12 object-cover rounded bg-gray-100" />
                         </td>
                         <td className="p-4 font-medium">{product.name}</td>
                         <td className="p-4 text-sm text-[#8c7b6d]">{product.category}</td>
                         <td className="p-4 font-bold text-[#3d3126]">
                            {product.priceOnRequest ? <span className="text-xs uppercase bg-gray-100 px-2 py-1 rounded">Sob Consulta</span> : product.price}
                         </td>
                          <td className="p-4 text-right">
                             <div className="flex justify-end items-center gap-2">
                                {deletingId === product.id ? (
                                   <div className="flex items-center gap-2 bg-red-50 p-1 rounded-lg border border-red-100 animate-pulse">
                                      <span className="text-[10px] font-bold text-red-600 uppercase px-1">Confirmar?</span>
                                      <button 
                                        type="button"
                                        onClick={() => confirmDelete(product.id)}
                                        className="bg-red-500 text-white text-[10px] px-2 py-1 rounded hover:bg-red-600 font-bold"
                                      >
                                        SIM
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => setDeletingId(null)}
                                        className="bg-gray-200 text-gray-600 text-[10px] px-2 py-1 rounded hover:bg-gray-300 font-bold"
                                      >
                                        NÃO
                                      </button>
                                   </div>
                                ) : (
                                   <>
                                      <button 
                                        type="button"
                                        onClick={() => handleEdit(product)} 
                                        className="text-[#c5a684] hover:text-[#3d3126] font-medium text-sm px-2 py-1 rounded hover:bg-[#fdf9f5] transition-colors"
                                      >
                                        Editar
                                      </button>
                                      <button 
                                        type="button"
                                        onClick={() => setDeletingId(product.id)} 
                                        className="text-red-400 hover:text-red-600 font-medium text-sm px-2 py-1 rounded hover:bg-red-50 transition-colors"
                                      >
                                        Excluir
                                      </button>
                                   </>
                                )}
                             </div>
                          </td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </main>

       {editingProduct && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto shadow-2xl">
               <form onSubmit={handleSubmit} className="p-5 md:p-8">
                  <h3 className="text-xl md:text-2xl font-serif font-bold mb-6 text-[#3d3126]">
                    {editingProduct.id && products.find(p => p.id === editingProduct.id) ? 'Editar Produto' : 'Novo Produto'}
                  </h3>
                  
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                      {/* Imagens & Vídeo */}
                      <div className="col-span-2 space-y-4 md:space-y-6">
                         <div className="bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-200">
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d] mb-4">Mídias do Produto (Fotos e Vídeos)</label>
                            
                            {/* Grid de Previews */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mb-6">
                               {(editingProduct.media || []).map((item, idx) => {
                                  const isPrincipal = item.url === editingProduct.image;
                                  return (
                                  <div key={idx} className={`relative aspect-square rounded-lg overflow-hidden border group transition-all ${isPrincipal ? 'border-[#3d3126] ring-2 ring-[#3d3126]/20' : 'border-gray-300'}`}>
                                     {item.type === 'image' ? (
                                        <img src={item.url} alt="" className="w-full h-full object-cover" />
                                     ) : (
                                        <div className="w-full h-full bg-black flex items-center justify-center relative">
                                           <video src={item.url} className="w-full h-full object-cover opacity-60" />
                                           <Play className="text-white absolute z-10" size={24} fill="white" />
                                        </div>
                                     )}
                                     
                                     {/* Botões de Ação Overlay */}
                                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                        {!isPrincipal && (
                                           <button 
                                              type="button"
                                              onClick={() => setAsPrincipal(idx)}
                                              className="bg-white text-[#3d3126] text-[10px] font-bold px-2 py-1 rounded shadow-sm hover:bg-gray-100 flex items-center gap-1"
                                           >
                                              <Star size={10} fill="#3d3126" /> Principal
                                           </button>
                                        )}
                                        <button 
                                           type="button"
                                           onClick={() => removeMedia(idx)}
                                           className="bg-red-500 text-white p-1.5 rounded-full shadow-sm hover:bg-red-600"
                                        >
                                           <X size={14} />
                                        </button>
                                     </div>

                                     {isPrincipal && (
                                        <div className="absolute top-0 inset-x-0 bg-[#3d3126] text-white text-[8px] text-center py-0.5 uppercase font-bold tracking-widest">Principal</div>
                                     )}
                                  </div>
                               )})}
                               
                               <label className={`aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-[#e1c9a9] hover:bg-[#fdf9f5] transition-all ${isCompressing ? 'opacity-50 pointer-events-none' : ''}`}>
                                  <Upload className="text-gray-400 mb-1" size={24} />
                                  <span className="text-[10px] text-gray-500 font-medium text-center px-2">Adicionar Fotos/Vídeos</span>
                                  <input 
                                     type="file" 
                                     multiple
                                     accept="image/*,video/*"
                                     onChange={handleMediaUpload}
                                     className="hidden"
                                  />
                               </label>
                            </div>

                            <div className="flex gap-2">
                               <input 
                                  type="text" 
                                  id="media-url-input"
                                  placeholder="Ou cole a URL de uma imagem ou vídeo..."
                                  className="flex-grow p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#dcc8b0]"
                                  onKeyDown={(e) => {
                                     if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addMediaUrl((e.target as HTMLInputElement).value);
                                        (e.target as HTMLInputElement).value = '';
                                     }
                                  }}
                               />
                               <button 
                                  type="button"
                                  onClick={() => {
                                     const input = document.getElementById('media-url-input') as HTMLInputElement;
                                     addMediaUrl(input.value);
                                     input.value = '';
                                  }}
                                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                               >
                                  Adicionar
                               </button>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-3 italic">Dica: A primeira mídia será a capa do produto. Você pode carregar vídeos de até 2MB diretamente.</p>
                         </div>
                      </div>

                     <div className="col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d] mb-2">Nome</label>
                        <input 
                          type="text" 
                          required
                          value={editingProduct.name} 
                          onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0]"
                        />
                     </div>
                     
                     <div className="bg-gray-50 p-4 rounded-lg col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d] mb-2">Preço</label>
                        
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input 
                                    type="checkbox"
                                    checked={editingProduct.priceOnRequest || false}
                                    onChange={e => setEditingProduct({...editingProduct, priceOnRequest: e.target.checked})}
                                    className="accent-[#3d3126] w-4 h-4"
                                />
                                <span className="text-sm text-[#3d3126]">Sob Consulta (Ocultar preço)</span>
                            </label>

                            <input 
                                type="text" 
                                placeholder="R$ 0,00"
                                value={editingProduct.price} 
                                disabled={editingProduct.priceOnRequest}
                                onChange={e => setEditingProduct({...editingProduct, price: e.target.value})}
                                className={`w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0] ${editingProduct.priceOnRequest ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white'}`}
                            />
                        </div>
                     </div>

                     <div className="col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d] mb-2">Categoria</label>
                        <select 
                          value={editingProduct.category} 
                          onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0] bg-white h-[88px]"
                        >
                           <option value="Terços">Terços</option>
                           <option value="Dezenas">Dezenas</option>
                           <option value="Pulseiras">Pulseiras</option>
                           <option value="Infantil">Infantil</option>
                           <option value="Escapulários">Escapulários</option>
                           <option value="Acessórios">Acessórios</option>
                        </select>
                     </div>

                     <div className="col-span-2">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d]">Descrição</label>
                            <button 
                                type="button"
                                onClick={handleGenerateDescription}
                                disabled={isGeneratingAI}
                                className="text-xs bg-gradient-to-r from-[#3d3126] to-[#594a3c] text-white px-3 py-1 rounded flex items-center gap-1 hover:opacity-90 disabled:opacity-50 transition-all"
                            >
                                <Wand2 size={12} /> {isGeneratingAI ? 'Escrevendo...' : 'Gerar com IA'}
                            </button>
                        </div>
                        <textarea 
                          rows={3}
                          value={editingProduct.description} 
                          onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0]"
                          placeholder="Digite ou clique em Gerar com IA..."
                        />
                     </div>

                     <div className="col-span-2">
                         <label className="block text-xs font-bold uppercase tracking-wider text-[#8c7b6d] mb-2">Badge (Opcional)</label>
                         <input 
                          type="text" 
                          placeholder="Ex: Destaque, Novo"
                          value={editingProduct.badge || ''} 
                          onChange={e => setEditingProduct({...editingProduct, badge: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#dcc8b0]"
                        />
                     </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                     <button 
                       type="button" 
                       onClick={() => setEditingProduct(null)}
                       className="px-6 py-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                     >
                       Cancelar
                     </button>
                     <button 
                       type="submit" 
                       className="px-6 py-2 bg-[#3d3126] text-white rounded-lg hover:bg-[#594a3c] transition-colors shadow-md"
                     >
                       Salvar Produto
                     </button>
                  </div>
               </form>
            </div>
         </div>
       )}
    </div>
  );
};