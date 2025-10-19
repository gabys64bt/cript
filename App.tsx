import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { TickerTape } from './components/TickerTape';
import { Dashboard } from './components/Dashboard';
import { CoinDetailView } from './components/CoinDetailView';
import { RiskReturnDashboard } from './components/RiskReturnDashboard';
import { getMarketData, getHistoricalData } from './services/coinGeckoService';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Coin, HistoricalData } from './types';

type View = 'dashboard' | 'detail' | 'risk-return';

function App() {
  // State management
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorites', []);
  const [historicalDataMap, setHistoricalDataMap] = useState<Map<string, HistoricalData>>(new Map());
  const [loadingRiskData, setLoadingRiskData] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Theme management
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Data fetching
  useEffect(() => {
    const fetchMarketData = async () => {
      setLoading(true);
      try {
        const data = await getMarketData(100);
        setCoins(data);
      } catch (error) {
        console.error("Failed to fetch market data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMarketData();

    const interval = setInterval(fetchMarketData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const filteredCoins = useMemo(() => {
    if (!searchTerm) {
      return coins;
    }
    return coins.filter(coin =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [coins, searchTerm]);

  // Handlers
  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    if (currentView !== 'dashboard') {
        setCurrentView('dashboard');
        setSelectedCoin(null);
    }
  };

  const handleSelectCoin = (coin: Coin) => {
    setSelectedCoin(coin);
    setCurrentView('detail');
  };

  const handleBackToDashboard = () => {
    setSelectedCoin(null);
    setCurrentView('dashboard');
  };

  const toggleFavorite = (coinId: string) => {
    setFavorites(prev => 
      prev.includes(coinId) ? prev.filter(id => id !== coinId) : [...prev, coinId]
    );
  };

  const handleSwitchToRiskReturn = useCallback(async () => {
    setCurrentView('risk-return');
    setLoadingRiskData(true);
  
    const coinsToFetch = coins.slice(0, 30);
    const newMap = new Map<string, HistoricalData>();
  
    console.log(`Fetching historical data for ${coinsToFetch.length} coins sequentially...`);
    for (const coin of coinsToFetch) {
      try {
        const data = await getHistoricalData(coin.id, 30);
        if (data && data.prices && data.prices.length > 0) {
          newMap.set(coin.id, data);
        } else {
           console.warn(`No historical data returned for ${coin.id}`);
        }
      } catch (error) {
        console.error(`Failed to fetch historical data for ${coin.id}`, error);
      }
      await new Promise(resolve => setTimeout(resolve, 50)); 
    }
  
    console.log(`Finished fetching. ${newMap.size} coins have historical data.`);
    setHistoricalDataMap(newMap);
    setLoadingRiskData(false);
  }, [coins]);

  // Render logic
  const renderContent = () => {
    switch (currentView) {
      case 'detail':
        return selectedCoin ? (
          <CoinDetailView coin={selectedCoin} onBack={handleBackToDashboard} />
        ) : (
          <Dashboard
            coins={filteredCoins}
            loading={loading}
            onSelectCoin={handleSelectCoin}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onSwitchView={handleSwitchToRiskReturn}
          />
        );
      case 'risk-return':
        return (
            <RiskReturnDashboard 
                coins={coins.slice(0, 30)}
                historicalDataMap={historicalDataMap}
                loading={loadingRiskData}
                onSelectCoin={handleSelectCoin}
                onBack={handleBackToDashboard}
            />
        );
      case 'dashboard':
      default:
        return (
          <Dashboard
            coins={filteredCoins}
            loading={loading}
            onSelectCoin={handleSelectCoin}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onSwitchView={handleSwitchToRiskReturn}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-dark-bg transition-colors duration-300 font-sans`}>
      <Header theme={theme} toggleTheme={toggleTheme} searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <TickerTape coins={coins.slice(0, 20)} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4">
        <p className="text-sm text-gray-500 dark:text-dark-text-secondary">
            Dados fornecidos pela <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer" className="text-primary dark:text-brand-gold hover:underline">CoinGecko</a>. Análise de IA por Gemini.
        </p>
      </footer>
    </div>
  );
}

export default App;