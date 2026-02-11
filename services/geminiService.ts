import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

export const generateDailySummary = async (project: Project): Promise<string> => {
  // Inicialização correta conforme diretrizes do SDK
  const apiKey = process.env.API_KEY || '';
  const ai = new GoogleGenAI({ apiKey });
  
  const tasksSummary = project.tasks
    .filter(t => t.status === 'IN_PROGRESS')
    .map(t => `${t.name} (${t.progress}% completo)`)
    .join(', ');

  const prompt = `
    Você é um assistente de engenharia civil sênior para o software SQUAD.
    Com base nos dados abaixo da obra "${project.name}", gere um resumo executivo diário de 3 parágrafos.
    - Progresso Total: ${project.completion}%
    - Status: ${project.status}
    - Atividades em andamento: ${tasksSummary}
    - Últimas fotos descrevem: ${project.photos.slice(0, 2).map(p => p.description).join('; ')}
    
    O tom deve ser profissional, técnico e focado em produtividade. Destaque alertas se a obra estiver em atraso.
    Idioma: Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar o resumo no momento.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Erro ao conectar com a IA para geração de diário.";
  }
};