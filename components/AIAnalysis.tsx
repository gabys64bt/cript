// FIX: Implement the AIAnalysis component, which was missing.
import React, { useState, useEffect } from 'react';
import { generateAIAnalysis } from '../services/geminiService';
import type { Coin, HistoricalData, NewsArticle, AIAnalysisResponse } from '../types';
import { Gauge } from './Gauge';

interface AIAnalysisProps {
  coin: Coin;
  historicalData: HistoricalData | null;
  news: NewsArticle[];
}

const AILoadingSkeleton: React.FC = () => (
    <div className="animate-pulse-fast">
        <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-48 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            <div className="flex-1 space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
        </div>
        <div className="mt-6 space-y-4">
            <div className="h-5 w-1/4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            </div>
        </div>
    </div>
);

const MarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
    return (
        <div className="prose prose-sm dark:prose-invert max-w-none text-gray-600 dark:text-dark-text-secondary">
            {text.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="text-lg font-bold mt-4 mb-2 text-gray-800 dark:text-dark-text">{paragraph.replace('### ', '')}</h3>
                }
                if (paragraph.startsWith('## ')) {
                    return <h2 key={index} className="text-xl font-bold mt-6 mb-3 text-gray-800 dark:text-dark-text">{paragraph.replace('## ', '')}</h2>
                }
                if (paragraph.startsWith('- ')) {
                    return <li key={index} className="ml-5 list-disc">{paragraph.replace('- ', '')}</li>
                }
                return <p key={index} className="mb-3">{paragraph}</p>
            })}
        </div>
    )
}

export const AIAnalysis: React.FC<AIAnalysisProps> = ({ coin, historicalData, news }) => {
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!historicalData) {
        return;
    }

    const getAnalysis = async () => {
      setLoading(true);
      setError(null);
      setAnalysisResult(null);
      try {
        const result = await generateAIAnalysis(coin, historicalData, news);
        if (result) {
          setAnalysisResult(result);
        } else {
          setError('Não foi possível gerar a análise. Por favor, tente novamente mais tarde.');
        }
      } catch (e) {
        console.error(e);
        setError('Ocorreu um erro ao comunicar com a IA.');
      } finally {
        setLoading(false);
      }
    };
    
    getAnalysis();
  }, [coin, historicalData, news]);

  const renderContent = () => {
    if (loading) {
      return <AILoadingSkeleton />;
    }
    if (error) {
      return <div className="text-center p-8 text-accent-red bg-red-50 dark:bg-red-900/20 rounded-lg">{error}</div>;
    }
    if (!analysisResult) {
      return <div className="text-center p-8 text-gray-500 dark:text-dark-text-secondary">Nenhuma análise disponível.</div>;
    }

    const { sentimentScore, analysis, keyPoints } = analysisResult;

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 flex justify-center">
                <Gauge score={sentimentScore} />
            </div>
            <div className="md:col-span-2">
                <h4 className="text-lg font-bold text-gray-800 dark:text-dark-text mb-2">Pontos-Chave</h4>
                <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-dark-text-secondary">
                    {keyPoints.map((point, index) => <li key={index}>{point}</li>)}
                </ul>
            </div>
        </div>
        <div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-dark-text mb-4">Análise Detalhada</h4>
            <MarkdownRenderer text={analysis} />
        </div>
      </div>
    );
  };
  
  return (
    <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl p-4 sm:p-6 mt-8">
        <div className="flex items-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-primary dark:text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text">Análise por IA (Gemini)</h3>
        </div>
        {renderContent()}
    </div>
  );
};
