import React from 'react';

interface GaugeProps {
  score: number; // A value between -1 and 1
}

export const Gauge: React.FC<GaugeProps> = ({ score }) => {
  const normalizedScore = (score + 1) / 2; // Normalize to 0-1 range
  const circumference = 2 * Math.PI * 40; // 40 is the radius
  const strokeDashoffset = circumference - (normalizedScore * circumference) / 2;

  const getColor = () => {
    if (score < -0.33) return 'text-accent-red';
    if (score > 0.33) return 'text-accent-green';
    return 'text-yellow-400';
  };
  
  const getBGColor = () => {
    if (score < -0.33) return 'bg-accent-red';
    if (score > 0.33) return 'bg-accent-green';
    return 'bg-yellow-400';
  }

  const rotation = normalizedScore * 180 - 90;

  return (
    <div className="relative w-48 h-24 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 100 50">
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="currentColor"
          className="text-gray-200 dark:text-gray-700"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="currentColor"
          className={getColor()}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
        />
      </svg>
      <div className="absolute bottom-0 w-full text-center">
        <span className={`text-2xl font-bold ${getColor()}`}>
            {score.toFixed(2)}
        </span>
        <p className="text-xs text-gray-500 dark:text-dark-text-secondary uppercase tracking-wider">Sentimento</p>
      </div>
    </div>
  );
};
