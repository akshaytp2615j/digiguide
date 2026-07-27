import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-opacity-30 hover:bg-opacity-50 transition-all duration-300"
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle theme"
    >
      {isDarkMode ? (
        <i className="fas fa-sun text-yellow-400 text-xl"></i>
      ) : (
        <i className="fas fa-moon text-purple-600 text-xl"></i>
      )}
    </button>
  );
}
