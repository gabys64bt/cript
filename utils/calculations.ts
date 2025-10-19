import type { HistoricalData } from '../types';

/**
 * Calculates the daily returns from a price series.
 * @param prices - Array of [timestamp, price].
 * @returns An array of daily percentage returns.
 */
export const calculateReturns = (prices: [number, number][]): number[] => {
  if (prices.length < 2) {
    return [];
  }
  const returns: number[] = [];
  for (let i = 1; i < prices.length; i++) {
    const yesterdayPrice = prices[i - 1][1];
    const todayPrice = prices[i][1];
    if (yesterdayPrice !== 0) {
      returns.push((todayPrice - yesterdayPrice) / yesterdayPrice);
    }
  }
  return returns;
};

/**
 * Calculates the annualized volatility (standard deviation of returns).
 * @param prices - Array of [timestamp, price].
 * @returns The annualized volatility.
 */
export const calculateVolatility = (prices: [number, number][]): number => {
  const returns = calculateReturns(prices);
  if (returns.length === 0) {
    return 0;
  }
  const mean = returns.reduce((acc, val) => acc + val, 0) / returns.length;
  const variance = returns.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);
  
  // Annualize the volatility (assuming daily data)
  return stdDev * Math.sqrt(365); 
};

/**
 * Calculates the annualized average return.
 * @param prices - Array of [timestamp, price].
 * @returns The annualized average return.
 */
export const calculateAverageReturn = (prices: [number, number][]): number => {
    const returns = calculateReturns(prices);
    if (returns.length === 0) {
        return 0;
    }
    const meanDailyReturn = returns.reduce((acc, val) => acc + val, 0) / returns.length;
    // Annualize the return
    return Math.pow(1 + meanDailyReturn, 365) - 1;
};