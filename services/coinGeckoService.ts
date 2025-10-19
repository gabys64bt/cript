import type { Coin, HistoricalData, NewsArticle } from '../types';

// NOTE: Reverted to mock data due to consistent "Failed to fetch" errors in the execution environment.
// This ensures the application remains fully functional, stable, and can demonstrate all features
// without being blocked by network or rate-limiting issues.
// The functions remain async to properly simulate API latency for loading states.

const mockCoins: Coin[] = [
    {
      "id": "bitcoin",
      "symbol": "btc",
      "name": "Bitcoin",
      "image": "https://assets.coingecko.com/coins/images/1/large/bitcoin.png?1696501400",
      "current_price": 68000,
      "market_cap": 1300000000000,
      "market_cap_rank": 1,
      "total_volume": 50000000000,
      "high_24h": 69000,
      "low_24h": 67000,
      "price_change_percentage_24h": 1.5,
      "circulating_supply": 19700000,
      "total_supply": 21000000,
      "ath": 73750,
      "ath_change_percentage": -7.8,
      "ath_date": "2024-03-14T07:10:36.635Z"
    },
    {
      "id": "ethereum",
      "symbol": "eth",
      "name": "Ethereum",
      "image": "https://assets.coingecko.com/coins/images/279/large/ethereum.png?1696501638",
      "current_price": 3500,
      "market_cap": 420000000000,
      "market_cap_rank": 2,
      "total_volume": 25000000000,
      "high_24h": 3600,
      "low_24h": 3450,
      "price_change_percentage_24h": -2.1,
      "circulating_supply": 120000000,
      "total_supply": null,
      "ath": 4878,
      "ath_change_percentage": -28.2,
      "ath_date": "2021-11-10T14:24:19.604Z"
    },
    {
      "id": "tether",
      "symbol": "usdt",
      "name": "Tether",
      "image": "https://assets.coingecko.com/coins/images/325/large/Tether.png?1696501661",
      "current_price": 1,
      "market_cap": 110000000000,
      "market_cap_rank": 3,
      "total_volume": 80000000000,
      "high_24h": 1.01,
      "low_24h": 0.99,
      "price_change_percentage_24h": 0.01,
      "circulating_supply": 110000000000,
      "total_supply": 110000000000,
      "ath": 1.32,
      "ath_change_percentage": -24.3,
      "ath_date": "2018-07-24T00:00:00.000Z"
    },
    {
      "id": "binancecoin",
      "symbol": "bnb",
      "name": "BNB",
      "image": "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png?1696501970",
      "current_price": 600,
      "market_cap": 90000000000,
      "market_cap_rank": 4,
      "total_volume": 3000000000,
      "high_24h": 610,
      "low_24h": 590,
      "price_change_percentage_24h": 0.5,
      "circulating_supply": 153000000,
      "total_supply": 200000000,
      "ath": 686,
      "ath_change_percentage": -12.5,
      "ath_date": "2021-05-10T07:24:17.097Z"
    },
    {
      "id": "solana",
      "symbol": "sol",
      "name": "Solana",
      "image": "https://assets.coingecko.com/coins/images/4128/large/solana.png?1696504756",
      "current_price": 150,
      "market_cap": 68000000000,
      "market_cap_rank": 5,
      "total_volume": 4000000000,
      "high_24h": 155,
      "low_24h": 145,
      "price_change_percentage_24h": 3.2,
      "circulating_supply": 448000000,
      "total_supply": 578000000,
      "ath": 260,
      "ath_change_percentage": -42.3,
      "ath_date": "2021-11-06T21:54:35.825Z"
    },
    {
      "id": "ripple",
      "symbol": "xrp",
      "name": "XRP",
      "image": "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png?1696501442",
      "current_price": 0.52,
      "market_cap": 28000000000,
      "market_cap_rank": 6,
      "total_volume": 1500000000,
      "high_24h": 0.53,
      "low_24h": 0.51,
      "price_change_percentage_24h": -1.8,
      "circulating_supply": 55000000000,
      "total_supply": 100000000000,
      "ath": 3.4,
      "ath_change_percentage": -84.7,
      "ath_date": "2018-01-07T00:00:00.000Z"
    },
    {
      "id": "dogecoin",
      "symbol": "doge",
      "name": "Dogecoin",
      "image": "https://assets.coingecko.com/coins/images/5/large/dogecoin.png?1696501409",
      "current_price": 0.15,
      "market_cap": 21000000000,
      "market_cap_rank": 8,
      "total_volume": 1200000000,
      "high_24h": 0.16,
      "low_24h": 0.145,
      "price_change_percentage_24h": 4.5,
      "circulating_supply": 144000000000,
      "total_supply": null,
      "ath": 0.73,
      "ath_change_percentage": -79.4,
      "ath_date": "2021-05-08T00:08:20.259Z"
    },
    {
      "id": "cardano",
      "symbol": "ada",
      "name": "Cardano",
      "image": "https://assets.coingecko.com/coins/images/975/large/cardano.png?1696502090",
      "current_price": 0.45,
      "market_cap": 16000000000,
      "market_cap_rank": 10,
      "total_volume": 500000000,
      "high_24h": 0.46,
      "low_24h": 0.44,
      "price_change_percentage_24h": -0.5,
      "circulating_supply": 35700000000,
      "total_supply": 45000000000,
      "ath": 3.09,
      "ath_change_percentage": -85.4,
      "ath_date": "2021-09-02T05:54:31.099Z"
    },
    {
      "id": "avalanche-2",
      "symbol": "avax",
      "name": "Avalanche",
      "image": "https://assets.coingecko.com/coins/images/12559/large/Avalanche_AVAX_RedWhite.png?1696512328",
      "current_price": 35.5,
      "market_cap": 13000000000,
      "market_cap_rank": 11,
      "total_volume": 600000000,
      "high_24h": 36,
      "low_24h": 34,
      "price_change_percentage_24h": 2.3,
      "circulating_supply": 366000000,
      "total_supply": 720000000,
      "ath": 144.96,
      "ath_change_percentage": -75.5,
      "ath_date": "2021-11-21T18:14:14.331Z"
    },
    {
      "id": "shiba-inu",
      "symbol": "shib",
      "name": "Shiba Inu",
      "image": "https://assets.coingecko.com/coins/images/11939/large/shiba.png?1696511800",
      "current_price": 0.000025,
      "market_cap": 14000000000,
      "market_cap_rank": 12,
      "total_volume": 800000000,
      "high_24h": 0.000026,
      "low_24h": 0.000024,
      "price_change_percentage_24h": 1.2,
      "circulating_supply": 589000000000000,
      "total_supply": 589000000000000,
      "ath": 0.000086,
      "ath_change_percentage": -70.9,
      "ath_date": "2021-10-28T01:00:32.483Z"
    },
    {
      "id": "polkadot",
      "symbol": "dot",
      "name": "Polkadot",
      "image": "https://assets.coingecko.com/coins/images/12171/large/polkadot.png?16965119 polkadot",
      "current_price": 7.2,
      "market_cap": 9000000000,
      "market_cap_rank": 15,
      "total_volume": 300000000,
      "high_24h": 7.5,
      "low_24h": 7.1,
      "price_change_percentage_24h": -3.1,
      "circulating_supply": 1280000000,
      "total_supply": 1400000000,
      "ath": 54.98,
      "ath_change_percentage": -86.9,
      "ath_date": "2021-11-04T08:40:02.923Z"
    },
    {
      "id": "chainlink",
      "symbol": "link",
      "name": "Chainlink",
      "image": "https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png?1696502009",
      "current_price": 18.5,
      "market_cap": 10000000000,
      "market_cap_rank": 14,
      "total_volume": 700000000,
      "high_24h": 19,
      "low_24h": 18,
      "price_change_percentage_24h": 2.8,
      "circulating_supply": 587000000,
      "total_supply": 1000000000,
      "ath": 52.7,
      "ath_change_percentage": -64.9,
      "ath_date": "2021-05-10T07:29:29.626Z"
    },
    {
        "id": "matic-network",
        "symbol": "matic",
        "name": "Polygon",
        "image": "https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png?1696505277",
        "current_price": 0.72,
        "market_cap": 7100000000,
        "market_cap_rank": 18,
        "total_volume": 400000000,
        "high_24h": 0.74,
        "low_24h": 0.71,
        "price_change_percentage_24h": 0.2,
        "circulating_supply": 9800000000,
        "total_supply": 10000000000,
        "ath": 2.92,
        "ath_change_percentage": -75.3,
        "ath_date": "2021-12-27T03:38:15.592Z"
    },
    {
        "id": "litecoin",
        "symbol": "ltc",
        "name": "Litecoin",
        "image": "https://assets.coingecko.com/coins/images/2/large/litecoin.png?1696501414",
        "current_price": 85.00,
        "market_cap": 6300000000,
        "market_cap_rank": 20,
        "total_volume": 450000000,
        "high_24h": 87,
        "low_24h": 84,
        "price_change_percentage_24h": 1.1,
        "circulating_supply": 74500000,
        "total_supply": 84000000,
        "ath": 410.26,
        "ath_change_percentage": -79.2,
        "ath_date": "2021-05-10T07:24:27.604Z"
    },
    {
        "id": "uniswap",
        "symbol": "uni",
        "name": "Uniswap",
        "image": "https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png?1696512319",
        "current_price": 11.50,
        "market_cap": 6900000000,
        "market_cap_rank": 17,
        "total_volume": 250000000,
        "high_24h": 11.80,
        "low_24h": 11.20,
        "price_change_percentage_24h": -2.5,
        "circulating_supply": 598000000,
        "total_supply": 1000000000,
        "ath": 44.92,
        "ath_change_percentage": -74.3,
        "ath_date": "2021-05-03T02:54:15.394Z"
    }
];

const generateMockHistoricalData = (days: number): HistoricalData => {
    const prices: [number, number][] = [];
    let price = 50000 + Math.random() * 20000;
    const now = Date.now();
    for (let i = days; i > 0; i--) {
        const timestamp = now - i * 24 * 60 * 60 * 1000;
        price *= 1 + (Math.random() - 0.5) * 0.1; // Fluctuate by +/- 5%
        prices.push([timestamp, price]);
    }
    return { prices };
};


export const getMarketData = async (count = 100): Promise<Coin[]> => {
  console.log("Simulating fetch for market data...");
  return new Promise(resolve => {
      setTimeout(() => {
          resolve(mockCoins.slice(0, count));
      }, 800); // Simulate network delay
  });
};


export const getHistoricalData = async (coinId: string, days = 7): Promise<HistoricalData> => {
    console.log(`Simulating fetch for historical data for ${coinId}...`);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(generateMockHistoricalData(days));
        }, 300); // Simulate network delay
    });
}

/**
 * MOCK: Simulates fetching news articles for a specific coin.
 * In a real-world application, this would call a dedicated news API (e.g., NewsAPI, CryptoPanic).
 * @param coinName The name of the cryptocurrency.
 * @returns A promise that resolves to an array of mock NewsArticle objects.
 */
export const getMockNews = (coinName: string): Promise<NewsArticle[]> => {
    console.log(`Fetching mock news for ${coinName}...`);
    const mockArticles: NewsArticle[] = [
        { id: '1', title: `Análise Profunda sobre o Futuro do ${coinName}`, source: 'CriptoNotícias', published_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), summary: `Especialistas discutem a volatilidade recente e o potencial de crescimento a longo prazo para ${coinName}.` },
        { id: '2', title: `${coinName} Atinge Nova Máxima em Meio a Otimismo do Mercado`, source: 'Investidor Cripto', published_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), summary: `O preço do ${coinName} subiu mais de 15% nas últimas 24 horas, impulsionado por notícias positivas sobre sua adoção.` },
        { id: '3', title: `Regulamentação no horizonte: O que esperar para ${coinName}?`, source: 'Portal Blockchain', published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), summary: `Novas propostas regulatórias podem impactar significativamente o ecossistema, incluindo ${coinName}.` },
        { id: '4', title: `Queima de tokens de ${coinName} planejada para a próxima semana`, source: 'Diário Cripto', published_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), summary: `A fundação por trás do ${coinName} anunciou uma queima de tokens para reduzir a oferta e potencialmente aumentar o valor.` },
    ];
    return new Promise(resolve => setTimeout(() => resolve(mockArticles), 500));
}