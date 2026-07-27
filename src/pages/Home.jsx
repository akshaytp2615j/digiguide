import React from 'react';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';

export default function Home({ setAgeGroup, onGo }) {
    const { isDarkMode } = useTheme();

    return (
        <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-[var(--bg-primary)] overflow-y-auto w-full relative transition-colors duration-300">
            <div className="absolute top-4 right-4 z-20">
                <ThemeToggle />
            </div>

            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="mb-8 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl shrink-0 border-2 animate-pulse-slow transition-colors duration-300"
                style={{
                    backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.15)' : 'rgba(8, 145, 178, 0.15)',
                    borderColor: isDarkMode ? '#06b6d4' : '#0891b2',
                    boxShadow: isDarkMode ? '0 0 50px rgba(6, 182, 212, 0.4)' : '0 0 50px rgba(8, 145, 178, 0.3)'
                }}>
                <i className={`fas fa-shield-alt text-5xl text-glow`}
                    style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
            </div>

            <h1 className="text-5xl font-black mb-2 tracking-tighter italic drop-shadow-lg">
                <span style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>DIGI</span> GUIDE
            </h1>
            <p className="text-[var(--text-secondary)] mb-12 uppercase tracking-[0.3em] text-[10px] font-bold">Revolution to Safety</p>

            <div className="w-full max-w-sm space-y-5 mt-6 relative z-10">
                <div onClick={() => { setAgeGroup('kid'); onGo('levels'); }}
                    className="p-6 rounded-2xl cursor-pointer transition shadow-lg flex items-center group active:scale-95 border"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        borderColor: isDarkMode ? '#0891b2' : '#06b6d4'
                    }}>
                    <i className={`fab fa-superpowers text-4xl mr-5 group-hover:scale-110 transition`}
                        style={{ color: '#fff' }}></i>
                    <div className="text-left">
                        <h3 className="text-lg font-black uppercase italic leading-none" style={{ color: '#fff' }}>👶 Kids' Corner</h3>
                        <p className="text-[10px] font-bold uppercase mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>Begin Missions</p>
                    </div>
                </div>

                <div onClick={() => { setAgeGroup('elder'); onGo('levels'); }}
                    className="p-6 rounded-2xl cursor-pointer border hover:border-opacity-100 transition shadow-lg flex items-center group active:scale-95"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(51, 65, 85, 0.5)' : 'rgba(8, 145, 178, 0.1)',
                        borderColor: isDarkMode ? '#0891b2' : '#06b6d4'
                    }}>
                    <i className="fas fa-book-reader text-4xl mr-5 group-hover:scale-110 transition text-glow"
                        style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
                    <div className="text-left">
                        <h3 className="text-lg font-bold uppercase italic leading-none transition-colors"
                            style={{ color: isDarkMode ? '#cbd5e1' : '#0c3a47' }}>👴 Elder's Guide</h3>
                        <p className="text-[10px] font-bold uppercase mt-1 transition-colors"
                            style={{ color: isDarkMode ? 'rgba(203, 213, 225, 0.7)' : '#475569' }}>Wisdom Lessons</p>
                    </div>
                </div>
            </div>

            <p className="mt-12 text-[10px] font-mono italic uppercase tracking-widest animate-pulse transition-colors duration-300"
                style={{ color: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.4)' }}>
                Secure Neural Link Active
            </p>
        </div>
    );
}
