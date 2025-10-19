import React, { useState, useMemo } from 'react';
import type { Coin, HistoricalData } from '../types';
import { calculateVolatility, calculateAverageReturn } from '../utils/calculations';

interface RiskReturnDashboardProps {
  coins: Coin[];
  historicalDataMap: Map<string, HistoricalData>;
  loading: boolean;
  onSelectCoin: (coin: Coin) => void;
  onBack: () => void;
}

interface PlotData {
  coin: Coin;
  risk: number;
  return: number;
}

export const RiskReturnDashboard: React.FC<RiskReturnDashboardProps> = ({
  coins,
  historicalDataMap,
  loading,
  onSelectCoin,
  onBack,
}) => {
  const [hoveredCoin, setHoveredCoin] = useState<PlotData | null>(null);

  const { plotData, averageRisk, averageReturn } = useMemo<{
    plotData: PlotData[];
    averageRisk: number;
    averageReturn: number;
  }>(() => {
    const calculatedData = coins
      .map(coin => {
        const history = historicalDataMap.get(coin.id);
        if (!history || !history.prices || history.prices.length < 2) {
          return null;
        }
        const risk = calculateVolatility(history.prices);
        const avgReturn = calculateAverageReturn(history.prices);
        
        if (isFinite(risk) && isFinite(avgReturn)) {
            return { coin, risk, return: avgReturn };
        }
        return null;
      })
      .filter((item): item is PlotData => item !== null);

    if (calculatedData.length === 0) {
      return { plotData: [], averageRisk: 0, averageReturn: 0 };
    }

    const totalRisk = calculatedData.reduce((acc, data) => acc + data.risk, 0);
    const totalReturn = calculatedData.reduce((acc, data) => acc + data.return, 0);
    
    return {
      plotData: calculatedData.sort((a,b) => a.coin.market_cap_rank - b.coin.market_cap_rank),
      averageRisk: totalRisk / calculatedData.length,
      averageReturn: totalReturn / calculatedData.length,
    };
  }, [coins, historicalDataMap]);
  
  if (loading) {
    return (
        <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-dark-text">Análise de Risco-Retorno (30d)</h2>
            <div className="h-96 bg-gray-200 dark:bg-dark-surface rounded-lg animate-pulse-fast flex items-center justify-center">
                <div className="text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-gray-500 dark:text-dark-text-secondary">Calculando métricas para os ativos...</p>
                </div>
            </div>
        </div>
    );
  }

  const padding = 60;
  const width = 800;
  const height = 500;

  const maxRisk = Math.max(...plotData.map(d => d.risk), 0) * 1.1;
  const returns = plotData.map(d => d.return);
  const minReturn = Math.min(...returns, 0);
  const maxReturn = Math.max(...returns, 0);
  const returnRange = maxReturn - minReturn;
  
  const paddedMinReturn = minReturn - returnRange * 0.1;
  const paddedMaxReturn = maxReturn + returnRange * 0.1;
  const paddedReturnRange = paddedMaxReturn - paddedMinReturn || 1;

  const xScale = (risk: number) => padding + (risk / maxRisk) * (width - padding * 2);
  const yScale = (ret: number) => height - padding - ((ret - paddedMinReturn) / paddedReturnRange) * (height - padding * 2);

  const avgRiskX = xScale(averageRisk);
  const avgReturnY = yScale(averageReturn);
  
  return (
    <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl p-4 sm:p-6">
       <div className="flex items-center justify-between mb-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Análise de Risco-Retorno (30d)</h2>
            <p className="text-gray-500 dark:text-dark-text-secondary mt-1">Compare a volatilidade e o retorno anualizado dos principais ativos.</p>
        </div>
        <button onClick={onBack} className="text-sm font-semibold text-primary dark:text-brand-gold hover:underline flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar ao Mercado
        </button>
       </div>
      <div className="relative group">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {/* Quadrant Labels */}
          <text x={avgRiskX - 10} y={avgReturnY - 10} textAnchor="end" className="text-xs fill-current text-gray-400 dark:text-gray-500 font-bold opacity-70">Alto Crescimento</text>
          <text x={avgRiskX + 10} y={avgReturnY - 10} textAnchor="start" className="text-xs fill-current text-gray-400 dark:text-gray-500 font-bold opacity-70">Especulativo</text>
          <text x={avgRiskX - 10} y={avgReturnY + 20} textAnchor="end" className="text-xs fill-current text-gray-400 dark:text-gray-500 font-bold opacity-70">Conservador</text>
          <text x={avgRiskX + 10} y={avgReturnY + 20} textAnchor="start" className="text-xs fill-current text-gray-400 dark:text-gray-500 font-bold opacity-70">Moderado</text>

          {/* Axes and Grid */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="currentColor" className="text-gray-200 dark:text-gray-700" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="currentColor" className="text-gray-200 dark:text-gray-700" />
          <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="currentColor" strokeDasharray="4" className="text-gray-300 dark:text-gray-600" />
          
          {/* Average Lines */}
          <line x1={avgRiskX} y1={padding} x2={avgRiskX} y2={height-padding} stroke="currentColor" strokeDasharray="4" className="text-gray-300 dark:text-gray-600" />
          <line x1={padding} y1={avgReturnY} x2={width-padding} y2={avgReturnY} stroke="currentColor" strokeDasharray="4" className="text-gray-300 dark:text-gray-600" />

          {/* Labels */}
          <text x={width / 2} y={height - 15} textAnchor="middle" className="text-xs fill-current text-gray-500 dark:text-dark-text-secondary font-semibold">Risco (Volatilidade Anualizada) →</text>
          <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height/2})`} className="text-xs fill-current text-gray-500 dark:text-dark-text-secondary font-semibold">Retorno Anualizado →</text>

          {/* Axis Ticks */}
          <text x={padding} y={yScale(0) + 12} textAnchor="start" className="text-xs fill-current text-gray-400">0%</text>
          <text x={padding - 8} y={yScale(paddedMaxReturn) + 5} textAnchor="end" className="text-xs fill-current text-gray-400">{(paddedMaxReturn*100).toFixed(0)}%</text>
          <text x={padding - 8} y={yScale(paddedMinReturn)} textAnchor="end" className="text-xs fill-current text-gray-400">{(paddedMinReturn*100).toFixed(0)}%</text>
          <text x={xScale(maxRisk)} y={height - padding + 15} textAnchor="end" className="text-xs fill-current text-gray-400">{(maxRisk*100).toFixed(0)}%</text>
          
          {/* Data Points */}
          {plotData.map(data => (
            <circle
              key={data.coin.id}
              cx={xScale(data.risk)}
              cy={yScale(data.return)}
              r={6}
              className="fill-current text-primary dark:text-brand-gold opacity-60 hover:opacity-100 transition-all cursor-pointer"
              style={{filter: `drop-shadow(0 0 3px ${data.return >= 0 ? '#00CC9B' : '#FF4C76'})`}}
              onMouseEnter={() => setHoveredCoin(data)}
              onMouseLeave={() => setHoveredCoin(null)}
              onClick={() => onSelectCoin(data.coin)}
            />
          ))}
        </svg>
        {hoveredCoin && (
          <div
            className="absolute bg-dark-card dark:bg-gray-800 text-white p-3 rounded-lg shadow-lg text-sm pointer-events-none transform -translate-x-1/2 -translate-y-full -mt-2"
            style={{ left: xScale(hoveredCoin.risk), top: yScale(hoveredCoin.return) }}
          >
            <div className="flex items-center mb-2">
                <img src={hoveredCoin.coin.image} className="w-5 h-5 mr-2 rounded-full" alt={hoveredCoin.coin.name}/>
                <span className="font-bold">{hoveredCoin.coin.name}</span>
            </div>
            <p>Risco: <span className="font-semibold">{(hoveredCoin.risk * 100).toFixed(2)}%</span></p>
            <p>Retorno: <span className="font-semibold">{(hoveredCoin.return * 100).toFixed(2)}%</span></p>
          </div>
        )}
      </div>

       {/* Data Table */}
       <div className="mt-8 overflow-x-auto">
        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-dark-text">Dados da Análise</h3>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-dark-surface dark:text-dark-text-secondary">
            <tr>
              <th scope="col" className="px-4 py-3 text-center font-semibold">#</th>
              <th scope="col" className="px-4 py-3 font-semibold">Ativo</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Volatilidade (Risco)</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Retorno Anualizado</th>
            </tr>
          </thead>
          <tbody>
            {plotData.length > 0 ? plotData.map(data => (
              <tr 
                key={data.coin.id} 
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark-surface cursor-pointer"
                onClick={() => onSelectCoin(data.coin)}
              >
                <td className="px-4 py-3 text-center text-gray-500 dark:text-dark-text-secondary">{data.coin.market_cap_rank}</td>
                <td className="px-4 py-3">
                    <div className="flex items-center">
                        <img src={data.coin.image} alt={data.coin.name} className="h-6 w-6 mr-3 rounded-full" />
                        <div>
                            <p className="font-bold text-gray-800 dark:text-dark-text">{data.coin.name}</p>
                            <p className="text-xs text-gray-500 dark:text-dark-text-secondary uppercase">{data.coin.symbol}</p>
                        </div>
                    </div>
                </td>
                <td className="px-4 py-3 text-right font-medium text-gray-800 dark:text-dark-text">{(data.risk * 100).toFixed(2)}%</td>
                <td className={`px-4 py-3 text-right font-medium ${data.return >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                  {(data.return * 100).toFixed(2)}%
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="text-center py-8 text-gray-500 dark:text-dark-text-secondary">
                  Não foi possível calcular os dados de risco e retorno.
                </td>
              </tr>
            )}
          </tbody>
        </table>
       </div>
    </div>
  );
};