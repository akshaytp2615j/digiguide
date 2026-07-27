import React from 'react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

export default function Header({ title, backTo, onGo }) {
    const { isDarkMode } = useTheme();

    return (
        <div className="p-6 flex items-center justify-between shadow-xl shrink-0 transition-colors duration-300"
            style={{
                backgroundColor: isDarkMode ? '#475569' : '#0891b2',
                borderColor: isDarkMode ? '#06b6d4' : '#0891b2'
            }}>
            <div className="flex items-center">
                <button onClick={() => onGo(backTo || 'levels')} className="mr-4 text-white hover:scale-110 transition">
                    <i className="fas fa-arrow-left text-xl"></i>
                </button>
                <h1 className="text-xl font-semibold italic uppercase tracking-tighter text-white">{title}</h1>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={() => onGo('chat')} className="w-10 h-10 rounded-full flex items-center justify-center border border-white hover:scale-110 transition"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <i className="fas fa-robot text-white"></i>
                </button>
                <button onClick={() => onGo('profile')} className="w-10 h-10 rounded-full flex items-center justify-center border border-white hover:scale-110 transition"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <i className="fas fa-user text-white"></i>
                </button>
                <ThemeToggle />
            </div>
        </div>
    );
}
