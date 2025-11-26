import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const createChatSession = (): Chat | null => {
  if (!ai) return null;
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Você é a "Bia", a assistente virtual inteligente da agência de viagens "BE Travel". 
      Seu tom é amigável, entusiasmado e profissional.
      Sua função é ajudar os usuários a:
      1. Descobrir destinos de viagem com base em seus interesses.
      2. Dar dicas sobre documentos, vistos e melhor época para viajar.
      3. Sugerir pacotes (invente preços razoáveis e detalhes atraentes se perguntarem, mas diga que são estimativas).
      4. Responder dúvidas sobre a agência (somos focados em experiências autênticas e conforto).
      
      Responda sempre em Português do Brasil. Seja concisa e use emojis para tornar a conversa leve.
      Se não souber algo, sugira que entrem em contato com um agente humano pelo email contato@betravel.com.`,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<AsyncIterable<string>> => {
  try {
    const result = await chat.sendMessageStream({ message });
    
    // Generator function to yield text chunks
    async function* textGenerator() {
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    }
    
    return textGenerator();

  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};