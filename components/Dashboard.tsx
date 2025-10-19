import React from 'react';
import type { Coin } from '../types';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(value);
};

const formatMarketCap = (value: number) => {
    if (value >= 1_000_000_000_000) {
        return `${formatCurrency(value / 1_000_000_000_000)} T`;
    }
    if (value >= 1_000_000_000) {
        return `${formatCurrency(value / 1_000_000_000)} B`;
    }
    if (value >= 1_000_000) {
        return `${formatCurrency(value / 1_000_000)} M`;
    }
    return formatCurrency(value);
}

interface CoinRowProps {
  coin: Coin;
  isFavorite: boolean;
  onSelectCoin: (coin: Coin) => void;
  toggleFavorite: (coinId: string) => void;
}

const CoinRow: React.FC<CoinRowProps> = ({ coin, isFavorite, onSelectCoin, toggleFavorite }) => {
  const priceChangeColor = coin.price_change_percentage_24h >= 0 ? 'text-accent-green' : 'text-accent-red';

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(coin.id);
  };

  return (
    <tr
      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark-surface cursor-pointer transition-colors duration-150"
      onClick={() => onSelectCoin(coin)}
      aria-label={`Ver detalhes de ${coin.name}`}
    >
      <td className="px-4 py-3 text-center">
        <button onClick={handleFavoriteClick} className="focus:outline-none" aria-label={`Favoritar ${coin.name}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-colors ${isFavorite ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-300'}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      </td>
      <td className="px-4 py-3 text-center text-sm text-gray-500 dark:text-dark-text-secondary">{coin.market_cap_rank}</td>
      <td className="px-4 py-3">
        <div className="flex items-center">
          <img src={coin.image} alt={coin.name} className="h-8 w-8 mr-4 rounded-full" />
          <div>
            <p className="font-bold text-gray-800 dark:text-dark-text">{coin.name}</p>
            <p className="text-sm text-gray-500 dark:text-dark-text-secondary uppercase">{coin.symbol}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 font-medium text-right text-gray-800 dark:text-dark-text">{formatCurrency(coin.current_price)}</td>
      <td className={`px-4 py-3 font-medium text-right ${priceChangeColor}`}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      <td className="px-4 py-3 text-right hidden sm:table-cell text-gray-800 dark:text-dark-text">{formatMarketCap(coin.market_cap)}</td>
      <td className="px-4 py-3 text-right hidden lg:table-cell text-gray-800 dark:text-dark-text">{formatMarketCap(coin.total_volume)}</td>
    </tr>
  );
};

const SkeletonRow: React.FC = () => (
    <tr className="border-b border-gray-200 dark:border-gray-700">
        <td className="px-4 py-3 text-center"><div className="h-5 w-5 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse-fast"></div></td>
        <td className="px-4 py-3 text-center"><div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast mx-auto"></div></td>
        <td className="px-4 py-3">
            <div className="flex items-center">
                <div className="h-8 w-8 mr-4 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse-fast"></div>
                <div>
                    <div className="h-4 w-24 mb-2 bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div>
                    <div className="h-3 w-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div>
                </div>
            </div>
        </td>
        <td className="px-4 py-3 text-right"><div className="h-4 w-20 ml-auto bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div></td>
        <td className="px-4 py-3 text-right"><div className="h-4 w-16 ml-auto bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div></td>
        <td className="px-4 py-3 text-right hidden sm:table-cell"><div className="h-4 w-28 ml-auto bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div></td>
        <td className="px-4 py-3 text-right hidden lg:table-cell"><div className="h-4 w-24 ml-auto bg-gray-200 dark:bg-gray-700 rounded animate-pulse-fast"></div></td>
    </tr>
)

interface DashboardProps {
  coins: Coin[];
  loading: boolean;
  onSelectCoin: (coin: Coin) => void;
  favorites: string[];
  toggleFavorite: (coinId: string) => void;
  onSwitchView: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ coins, loading, onSelectCoin, favorites, toggleFavorite, onSwitchView }) => {
  
  const sortedCoins = React.useMemo(() => {
    return [...coins].sort((a, b) => {
      const aIsFavorite = favorites.includes(a.id);
      const bIsFavorite = favorites.includes(b.id);
      if (aIsFavorite && !bIsFavorite) return -1;
      if (!aIsFavorite && bIsFavorite) return 1;
      return a.market_cap_rank - b.market_cap_rank;
    });
  }, [coins, favorites]);

  return (
    <div className="bg-white dark:bg-dark-card shadow-lg rounded-xl overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">Mercado de Criptomoedas</h2>
          <p className="text-gray-500 dark:text-dark-text-secondary mt-1">Dados atualizados das principais moedas digitais.</p>
        </div>
        <button 
          onClick={onSwitchView}
          className="bg-primary/10 text-primary dark:bg-brand-gold/20 dark:text-brand-gold font-semibold py-2 px-4 rounded-full transition-colors hover:bg-primary/20 dark:hover:bg-brand-gold/30 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Análise de Risco-Retorno
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-dark-surface dark:text-dark-text-secondary">
            <tr>
              <th scope="col" className="px-4 py-3 w-12 text-center font-semibold">Fav</th>
              <th scope="col" className="px-4 py-3 text-center font-semibold">#</th>
              <th scope="col" className="px-4 py-3 font-semibold">Ativo</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Preço</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">24h %</th>
              <th scope="col" className="px-4 py-3 text-right hidden sm:table-cell font-semibold">Capitalização de Mercado</th>
              <th scope="col" className="px-4 py-3 text-right hidden lg:table-cell font-semibold">Volume (24h)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 10 }).map((_, i) => <SkeletonRow key={i} />)
            ) : (
              sortedCoins.map(coin => (
                <CoinRow
                  key={coin.id}
                  coin={coin}
                  onSelectCoin={onSelectCoin}
                  isFavorite={favorites.includes(coin.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))
            )}
          </tbody>
        </table>
        {!loading && coins.length === 0 && (
            <div className="text-center p-8 text-gray-500 dark:text-dark-text-secondary">
                Nenhuma criptomoeda encontrada.
            </div>
        )}
      </div>
    </div>
  );
};