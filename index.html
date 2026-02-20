import { GoogleGenAI } from "@google/genai";

// Inicialização segura do cliente
// OBS: Em produção, nunca exponha a API KEY diretamente no frontend. 
// O ideal é chamar seu backend, que por sua vez chama o Gemini.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Atue como um especialista em marketing de e-commerce.
      Escreva uma descrição atraente, curta e vendedora (máximo 300 caracteres) para um produto.
      
      Produto: ${productName}
      Categoria: ${category}
      
      A descrição deve focar nos benefícios e despertar desejo. Use português do Brasil.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Descrição não disponível no momento.";
  } catch (error) {
    console.error("Erro ao gerar descrição com Gemini:", error);
    return "Não foi possível gerar a descrição automática. Por favor, tente novamente.";
  }
};