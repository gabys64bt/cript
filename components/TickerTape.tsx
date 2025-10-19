import React from 'react';
import type { Coin } from '../types';

interface TickerTapeProps {
    coins: Coin[];
}

const TickerItem: React.FC<{ coin: Coin }> = ({ coin }) => {
    const priceChangeColor = coin.price_change_percentage_24h >= 0 ? 'text-accent-green' : 'text-accent-red';

    return (
        <a href="#" className="inline-flex items-center p-2 mr-6 text-sm">
            <img src={coin.image} alt={coin.name} className="w-5 h-5 mr-2" />
            <span className="font-semibold uppercase text-gray-300 mr-2">{coin.symbol}</span>
            <span className="text-gray-100 mr-2">${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className={priceChangeColor}>{coin.price_change_percentage_24h.toFixed(2)}%</span>
        </a>
    );
};

export const TickerTape: React.FC<TickerTapeProps> = ({ coins }) => {
    if (!coins || coins.length === 0) {
        return (
            <div className="bg-[#14171F] py-2 text-white overflow-hidden whitespace-nowrap">
                <div className="animate-pulse-fast h-6 bg-gray-700/50"></div>
            </div>
        );
    }
    
    // Duplicate the array for a seamless loop
    const tickerItems = [...coins, ...coins, ...coins, ...coins];

    return (
        <div className="bg-[#14171F] text-white overflow-hidden whitespace-nowrap relative">
            <div className="inline-block animate-marquee py-2">
                {tickerItems.map((coin, index) => (
                    <TickerItem key={`${coin.id}-${index}`} coin={coin} />
                ))}
            </div>
            <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-[#14171F] to-transparent"></div>
            <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-[#14171F] to-transparent"></div>
        </div>
    );
};
