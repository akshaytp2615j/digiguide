import React from 'react';
import Header from '../components/Header';
import { useTheme } from '../context/ThemeContext';

export default function LevelSummary({ isKid, currentModule, completedMissions, onGo }) {
    const { isDarkMode } = useTheme();

    return (
        <div className="h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
            <Header title={currentModule?.title || "Mission Intel"} backTo="levels" onGo={onGo} />
            <div className="flex-1 overflow-y-auto p-8 text-center">
                <div className="w-full h-4 rounded-full mb-10 border-2 overflow-hidden shadow-inner transition-colors"
                    style={{
                        backgroundColor: isDarkMode ? '#334155' : '#e0f2fe',
                        borderColor: isDarkMode ? '#475569' : '#0891b2'
                    }}>
                    <div className="h-full transition-all duration-1000" 
                        style={{
                            width: completedMissions.includes(currentModule?.id) ? '100%' : '30%',
                            backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                            boxShadow: isDarkMode ? '0 0 15px rgba(6, 182, 212, 0.5)' : '0 0 15px rgba(8, 145, 178, 0.5)'
                        }}></div>
                </div>
                <div className="p-10 rounded-[50px] border-4 mb-10 shadow-2xl relative transition-colors"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(51, 65, 85, 0.4)' : 'rgba(8, 145, 178, 0.05)',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.5)'
                    }}>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-semibold uppercase italic tracking-tighter transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Mission Intel</h3>
                        <i className={`${currentModule?.icon} text-4xl`} style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
                    </div>
                    <p className="text-xl leading-relaxed font-medium tracking-tight text-left opacity-90">{currentModule?.briefing}</p>
                </div>
                <button onClick={() => onGo('levelGame')} className="w-full py-6 text-white font-semibold rounded-[2rem] uppercase shadow-2xl transition transform hover:-translate-y-1 tracking-widest text-lg border-2 active:scale-95"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        borderColor: isDarkMode ? '#0891b2' : '#06b6d4'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = isDarkMode ? '#0891b2' : '#06b6d4';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = isDarkMode ? '#06b6d4' : '#0891b2';
                    }}>
                    Accept Challenge
                </button>
                <button onClick={() => onGo('levels')} className="w-full py-4 font-semibold uppercase text-[10px] tracking-[0.5em] mt-4 transition" style={{ color: isDarkMode ? 'rgba(203, 213, 225, 0.7)' : '#475569' }}
                    onMouseEnter={(e) => {
                        e.target.style.color = isDarkMode ? '#06b6d4' : '#0891b2';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.color = isDarkMode ? 'rgba(203, 213, 225, 0.7)' : '#475569';
                    }}>
                    Back to Missions
                </button>
            </div>
        </div>
    );
}
