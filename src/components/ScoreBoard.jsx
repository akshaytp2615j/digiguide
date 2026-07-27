import React from 'react';

export default function ScoreBoard({ score, rewards, onRewardsClick, isDarkMode }) {
    return (
        <div className="flex p-4 gap-4 relative z-10 select-none">
            {/* Score box */}
            <div className="flex-1 card-glass p-5 text-center rounded-3xl border-2 shadow-lg transition-transform duration-300 hover:scale-105"
                style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.4)' : '#bae6fd'
                }}>
                <p className="text-[10px] text-[var(--text-secondary)] font-black uppercase tracking-widest mb-1">
                    🛡️ Safety Score
                </p>
                <p className="text-4xl font-black text-glow" style={{ color: isDarkMode ? '#06b6d4' : '#0284c7' }}>
                    {score}
                </p>
            </div>
            
            {/* Medals box */}
            <div 
                onClick={onRewardsClick}
                className="flex-1 card-glass p-5 text-center cursor-pointer rounded-3xl border-2 shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: isDarkMode ? 'rgba(234, 179, 8, 0.4)' : '#fef08a'
                }}>
                <p className="text-[10px] text-[var(--text-secondary)] font-black uppercase tracking-widest mb-1">
                    🏆 Medals Won
                </p>
                <p className="text-4xl font-black text-yellow-500 drop-shadow-md animate-pulse-slow">
                    {rewards}
                </p>
            </div>
        </div>
    );
}
