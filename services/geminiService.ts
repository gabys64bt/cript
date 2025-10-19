// FIX: Implement the full Gemini service to provide AI-powered analysis.
import { GoogleGenAI, Type } from "@google/genai";
import type { Coin, HistoricalData, NewsArticle, AIAnalysisResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        sentimentScore: {
            type: Type.NUMBER,
            description: "Um número entre -1 (muito pessimista/bearish) e 1 (muito otimista/bullish) representando o sentimento geral do mercado para esta criptomoeda."
        },
        analysis: {
            type: Type.STRING,
            description: "Uma análise técnica e fundamentalista detalhada em português do Brasil, formatada em Markdown. Deve incluir prós, contras e uma conclusão sobre o potencial de investimento. A análise deve ser objetiva e baseada nos dados fornecidos."
        },
        keyPoints: {
            type: Type.ARRAY,
            description: "Uma lista de 3 a 5 pontos-chave (bullet points) resumindo os aspectos mais importantes da análise.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["sentimentScore", "analysis", "keyPoints"]
};


function formatDataForPrompt(coin: Coin, historicalData: HistoricalData | null, news: NewsArticle[]): string {
    let prompt = `## Análise da Criptomoeda: ${coin.name} (${coin.symbol.toUpperCase()})\n\n`;
    
    prompt += "### Dados de Mercado Atuais:\n";
    prompt += `- Preço: ${coin.current_price.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })}\n`;
    prompt += `- Variação 24h: ${coin.price_change_percentage_24h.toFixed(2)}%\n`;
    prompt += `- Capitalização de Mercado: ${coin.market_cap.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })}\n`;
    prompt += `- Volume 24h: ${coin.total_volume.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })}\n`;
    prompt += `- Rank: #${coin.market_cap_rank}\n\n`;

    if (historicalData && historicalData.prices.length > 0) {
        prompt += "### Dados Históricos (últimos 7 dias):\n";
        const startPrice = historicalData.prices[0][1];
        const endPrice = historicalData.prices[historicalData.prices.length - 1][1];
        const change = ((endPrice - startPrice) / startPrice) * 100;
        prompt += `- Preço inicial: ${startPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })}\n`;
        prompt += `- Preço final: ${endPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })}\n`;
        prompt += `- Variação nos últimos 7 dias: ${change.toFixed(2)}%\n\n`;
    }

    if (news.length > 0) {
        prompt += "### Últimas Notícias:\n";
        news.forEach(article => {
            prompt += `- **${article.title}** (${article.source}): ${article.summary}\n`;
        });
        prompt += "\n";
    }

    prompt += `Com base nos dados fornecidos, por favor, gere uma análise completa para um investidor. Retorne a resposta estritamente no formato JSON, seguindo o schema definido.`;

    return prompt;
}


export async function generateAIAnalysis(coin: Coin, historicalData: HistoricalData | null, news: NewsArticle[]): Promise<AIAnalysisResponse | null> {
    const prompt = formatDataForPrompt(coin, historicalData, news);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.3,
            },
        });

        const jsonText = response.text.trim();
        const cleanJsonText = jsonText.replace(/^```json\s*/, '').replace(/```$/, '');
        
        const result: AIAnalysisResponse = JSON.parse(cleanJsonText);
        return result;

    } catch (error) {
        console.error("Error generating AI analysis:", error);
        return null;
    }
}
