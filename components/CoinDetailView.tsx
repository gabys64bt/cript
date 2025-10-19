import React, { useState, useEffect } from 'react';
import type { Coin, HistoricalData, NewsArticle } from '../types';
import { getHistoricalData, getMockNews } from '../services/coinGeckoService';
import { AIAnalysis } from './AIAnalysis';
import { calculateVolatility } from '../utils/calculations';

interface CoinDetailViewProps {
  coin: Coin;
  onBack: () => void;
}

const formatCurrency = (value: number, minimumFractionDigits = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits,
      maximumFractionDigits: 6,
    }).format(value);
};

const formatLargeNumber = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short'
    }).format(value);
}

const StatCard: React.FC<{ label: string; value: string | number; change?: number }> = ({ label, value, change }) => (
    <div className="bg-gray-50 dark:bg-dark-surface p-4 rounded-lg">
        <p className="text-sm text-gray-500 dark:text-dark-text-secondary">{label}</p>
        <p className="text-xl font-bold text-gray-800 dark:text-dark-text">{value}</p>
        {change !== undefined && (
            <p className={`text-sm font-semibold ${change >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                {change.toFixed(2)}%
            </p>
        )}
    </div>
);

const SimplePriceChart: React.FC<{data: HistoricalData}> = ({ data }) => {
    if (!data || !data.prices || data.prices.length === 0) {
        return <div className="h-64 flex items-center justify-center text-gray-500">Dados do gráfico indisponíveis.</div>;
    }

    const prices = data.prices.map(p => p[1]);
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);
    const priceRange = maxPrice - minPrice;

    const width = 500;
    const height = 200;
    const padding = 20;
    
    const points = prices.map((price, i) => {
        const x = (i / (prices.length - 1)) * (width - 2 * padding) + padding;
        const y = height - padding - ((price - minPrice) / priceRange) * (height - 2 * padding);
        return `${x},${y}`;
    }).join(' ');
    
    const priceChange = prices[prices.length - 1] - prices[0];
    const strokeColor = priceChange >= 0 ? '#00CC9B' : '#FF4C76';

    return (
        <div className="w-full">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{stopColor: strokeColor, stopOpacity: 0.2}} />
                        <stop offset="100%" style={{stopColor: strokeColor, stopOpacity: 0}} />
                    </linearGradient>
                </defs>
                <polyline
                    fill="url(#gradient)"
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={`${padding},${height - padding} ${points} ${width - padding},${height - padding}`}
                />
                 <polyline
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                />
            </svg>
            <div className="flex justify-between text-xs text-gray-500 dark:text-dark-text-secondary px-2">
                <span>{new Date(data.prices[0][0]).toLocaleDateString()}</span>
                <span>{new Date(data.prices[data.prices.length - 1][0]).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

export const CoinDetailView: React.FC<CoinDetailViewProps> = ({ coin, onBack }) => {
  const [historicalData, setHistoricalData] = useState<HistoricalData | null>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [volatility, setVolatility] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [history, newsData] = await Promise.all([
          getHistoricalData(coin.id),
          getMockNews(coin.name)
        ]);
        setHistoricalData(history);
        setNews(newsData);
        if (history && history.prices.length > 1) {
            setVolatility(calculateVolatility(history.prices));
        }
      } catch (error) {
        console.error("Failed to fetch coin details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [coin]);

  return (
    <div>
        <button onClick={onBack} className="mb-6 flex items-center text-sm font-semibold text-primary dark:text-brand-gold hover:underline">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar ao Mercado
        </button>
      <div className="flex items-center mb-6">
        <img src={coin.image} alt={coin.name} className="h-12 w-12 mr-4" />
        <div>
          <h1 className="text-3xl font-bold">{coin.name} <span className="text-gray-500 dark:text-dark-text-secondary uppercase">{coin.symbol}</span></h1>
          <p className="text-2xl font-bold">{formatCurrency(coin.current_price)}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Capitalização" value={formatCurrency(coin.market_cap, 0)} change={coin.price_change_percentage_24h} />
        <StatCard label="Volume (24h)" value={formatCurrency(coin.total_volume, 0)} />
        <StatCard label="Fornecimento" value={formatLargeNumber(coin.circulating_supply)} />
        <StatCard label="Posição no Rank" value={`#${coin.market_cap_rank}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl p-4 sm:p-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-4">Desempenho (7d)</h3>
            {loading ? (
                 <div className="h-64 flex items-center justify-center">
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div>
                 </div>
            ) : (
                 <SimplePriceChart data={historicalData!} />
            )}
          </div>
          <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl p-4 sm:p-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-4">Indicadores Personalizados</h3>
            {loading ? (
                <div className="animate-pulse-fast space-y-4">
                    <div className="h-8 w-1/3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-10 w-1/2 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
            ) : (
                <div className="flex flex-col justify-center h-full">
                    <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Volatilidade (Anualizada 7d)</p>
                    <p className="text-3xl font-bold text-primary dark:text-brand-gold">
                        {volatility !== null ? `${(volatility * 100).toFixed(2)}%` : 'N/A'}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Mede a intensidade da variação de preço do ativo.</p>
                </div>
            )}
          </div>
      </div>
      
      <AIAnalysis coin={coin} historicalData={historicalData} news={news} />
      
    </div>
  );
};