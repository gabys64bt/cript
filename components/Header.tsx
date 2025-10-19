import React from 'react';

// Novo logotipo SVG para CriptoAnálise Pro
const Logo = () => (
  <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary dark:text-brand-gold">
      {/* Círculo representa 'Pro' ou uma análise completa */}
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2.5"/>
      {/* 'C' e 'A' estilizados para CriptoAnálise */}
      <path d="M28 14C24.5 12 17 14.5 15 20C17 25.5 24.5 28 28 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 24L19 16L23 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="16.5" y1="21.5" x2="21.5" y2="21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <span className="font-bold text-xl text-gray-800 dark:text-white tracking-tight hidden sm:inline">
      CriptoAnálise <span className="text-primary dark:text-brand-gold">Pro</span>
    </span>
  </div>
);

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, searchTerm, onSearchChange }) => {
  return (
    <header className="bg-white dark:bg-dark-surface shadow-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex-shrink-0">
            <Logo />
          </div>

          <div className="flex-1 flex justify-center px-2 lg:ml-6 lg:justify-center">
            <div className="max-w-lg w-full lg:max-w-md">
              <label htmlFor="search" className="sr-only">Pesquisar</label>
              <div className="relative text-gray-400 focus-within:text-gray-600 dark:focus-within:text-gray-200">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input 
                  id="search" 
                  name="search" 
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-full leading-5 bg-gray-100 dark:bg-dark-bg text-gray-900 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-500 focus:bg-white dark:focus:bg-dark-card focus:ring-2 focus:ring-primary dark:focus:ring-brand-gold sm:text-sm transition duration-150 ease-in-out" 
                  placeholder="Pesquisar por ativo..." 
                  type="search"
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-card hover:text-gray-800 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-hover focus:ring-white dark:focus:ring-offset-brand-gold dark:focus:ring-dark-surface"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};