import { GoogleGenAI } from "@google/genai";
import { Task, Technician } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDispatchMessage = async (
  task: Partial<Task>,
  technician: Technician
): Promise<string> => {
  try {
    const prompt = `
      Atue como um despachante de serviços operacionais profissional da EDP.
      Crie uma mensagem formatada para enviar via WhatsApp para o técnico ${technician.name}.
      
      Dados da Atividade:
      - Título Completo (OS + Assunto): ${task.title}
      - Atividade: ${task.activity}
      - Descrição: ${task.description}
      - Local: ${task.location}
      - Prioridade: ${task.priority}
      
      Use EXATAMENTE este modelo de formatação (respeite as quebras de linha e asteriscos para negrito):

      Olá ${technician.name},

      Segue atividade do dia !

      📝 *${task.title}*
      🛠️ *Atividade:* ${task.activity}
      📃 *Descrição:* ${task.description}
      📍 *Local:* ${task.location}
      ⚠️ *Prioridade:* ${task.priority}

      ---
      Atenção *SEGURANÇA* sempre em primeiro lugar.

      Bom Trabalho.

      Despacho Inteligente.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "Erro ao gerar mensagem.";
  } catch (error) {
    console.error("Error generating message:", error);
    // Fallback format updated to match the specific request
    return `Olá ${technician.name},\n\nSegue atividade do dia !\n\n📝 *${task.title}*\n🛠️ *Atividade:* ${task.activity}\n📃 *Descrição:* ${task.description}\n📍 *Local:* ${task.location}\n⚠️ *Prioridade:* ${task.priority}\n\n---\nAtenção *SEGURANÇA* sempre em primeiro lugar.\n\nBom Trabalho.\n\nDespacho Inteligente.`;
  }
};