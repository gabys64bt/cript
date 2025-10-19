// FIX: Define and export type interfaces to be used across the application.
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
}

export interface HistoricalData {
  prices: [number, number][]; // [timestamp, price]
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  published_at: string;
  summary: string;
}

export interface AIAnalysisResponse {
    sentimentScore: number; // -1 (bearish) to 1 (bullish)
    analysis: string; // Detailed analysis text in Markdown
    keyPoints: string[]; // A few key bullet points
}
