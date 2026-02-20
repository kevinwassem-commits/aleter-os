export interface MediaItem {
  type: 'image' | 'video';
  url: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  priceOnRequest?: boolean;
  image: string; // Mantido para compatibilidade (será a URL da mídia principal)
  images?: string[]; // Mantido para compatibilidade
  videoUrl?: string; // Mantido para compatibilidade
  media?: MediaItem[]; // Novo campo unificado
  description: string;
  badge?: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Terço Cristal Rosa",
    category: "Terços",
    price: "R$ 89,90",
    image: "https://images.unsplash.com/photo-1629235987093-277553f12456?q=80&w=1000&auto=format&fit=crop",
    description: "Terço delicado com contas de cristal rosa e crucifixo em metal prateado. Perfeito para presentear.",
    badge: "Destaque",
    images: [
        "https://images.unsplash.com/photo-1629235987093-277553f12456?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    name: "Terço Madrepérola Dourado",
    category: "Terços",
    price: "R$ 129,90",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop",
    description: "Terço elegante com contas de madrepérola natural e detalhes em metal dourado.",
    badge: "Destaque"
  },
  {
    id: 3,
    name: "Terço Infantil Anjo da Guarda",
    category: "Infantil",
    price: "R$ 59,90",
    image: "https://images.unsplash.com/photo-1545558190-25e2b415b3c3?q=80&w=1000&auto=format&fit=crop",
    description: "Terço especial para crianças com medalha do Anjo da Guarda e contas coloridas.",
    badge: "Destaque"
  },
  {
    id: 4,
    name: "Dezena Nossa Senhora",
    category: "Dezenas",
    price: "R$ 39,90",
    image: "https://images.unsplash.com/photo-1601121869875-d144e1d6d2b3?q=80&w=1000&auto=format&fit=crop",
    description: "Dezena portátil com imagem de Nossa Senhora e contas de cristal azul."
  },
  {
    id: 5,
    name: "Terço Madeira Natural",
    category: "Terços",
    price: "R$ 79,90",
    image: "https://images.unsplash.com/photo-1632662973076-749e79435b69?q=80&w=1000&auto=format&fit=crop",
    description: "Terço clássico com contas de madeira escura e acabamento em bronze envelhecido."
  },
  {
    id: 6,
    name: "Pulseira Terço Prata",
    category: "Pulseiras",
    price: "R$ 149,90",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1000&auto=format&fit=crop",
    description: "Pulseira delicada em prata 925 com mini crucifixo e contas discretas.",
    images: [
        "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1611095973763-414019e72400?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1605218427368-35b8095cdb5a?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    id: 7,
    name: "Terço Primeira Comunhão",
    category: "Infantil",
    price: "R$ 180,00",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop",
    description: "Terço de pérolas brancas em caixa de veludo, ideal para Primeira Eucaristia."
  },
  {
    id: 8,
    name: "Dezena São Bento",
    category: "Dezenas",
    price: "R$ 29,90",
    image: "https://images.unsplash.com/photo-1620317374026-64663e2632b8?q=80&w=1000&auto=format&fit=crop",
    description: "Dezena resistente com contas pretas e medalha de São Bento em metal."
  }
];