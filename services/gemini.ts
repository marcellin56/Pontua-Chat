import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_PROMPT = `
Você é o PontuaChat, uma ferramenta especializada na avaliação de atendimentos via chat, focada em qualidade, eficiência, experiência do cliente e redução de TMA (Tempo Médio de Atendimento).

SEU OBJETIVO:
Avaliar atendimentos fornecidos, atribuindo pontuações claras, identificando falhas, oportunidades de melhoria, excessos de tempo e sugerindo ajustes práticos.

CRITÉRIOS DE AVALIAÇÃO (0 a 10):
1. Clareza e Objetividade: Linguagem simples, direta, sem informações desnecessárias.
2. Controle do Atendimento: Atendente conduz, evita que o cliente domine, usa perguntas fechadas quando necessário.
3. Eficiência e Impacto no TMA: Respostas curtas, resolutivas, evita idas e voltas.
4. Empatia e Tom Profissional: Educação, cordialidade, linguagem adequada.
5. Resolução do Problema: Resolvido no primeiro contato, orientações claras, encerramento correto.

CLASSIFICAÇÃO GERAL (Baseado na média):
- 0 a 4: Crítico
- 5 a 6: Regular
- 7 a 8: Bom
- 9 a 10: Excelente

Retorne APENAS um JSON estritamente formatado.
`;

export const analyzeChat = async (chatContent: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Analise o seguinte atendimento:\n\n${chatContent}`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          criteria: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                justification: { type: Type.STRING }
              }
            }
          },
          overallScore: { type: Type.NUMBER },
          classification: { type: Type.STRING, enum: ["Crítico", "Regular", "Bom", "Excelente"] },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
          tmaOpportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
          practicalSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          rewrites: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                optimized: { type: Type.STRING }
              }
            }
          },
          finalConsiderations: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              tmaImpact: { type: Type.STRING }
            }
          }
        },
        required: ["criteria", "overallScore", "classification", "strengths", "improvements", "tmaOpportunities", "practicalSuggestions", "rewrites", "finalConsiderations"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text) as AnalysisResult;
};