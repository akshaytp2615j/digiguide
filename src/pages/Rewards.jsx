import React from 'react';
import Header from '../components/Header';
import { useTheme } from '../context/ThemeContext';

export default function Rewards({ score, completedMissions, content, onGo }) {
    const { isDarkMode } = useTheme();
    const missions = content?.missions || [];

    const getMedalColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return '#CD7F32'; // Bronze
            case 'Medium': return '#C0C0C0'; // Silver
            case 'Hard': return '#FFD700'; // Gold
            default: return '#CD7F32';
        }
    };

    return (
        <div className="h-full flex flex-col w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            <Header title="Rewards Vault" backTo="profile" onGo={onGo} />
            <div className="p-8 flex-1 overflow-y-auto text-center pb-20">
                <i className="fas fa-medal text-8xl text-yellow-500 mb-6 animate-bounce" style={{ textShadow: '0 0 50px rgba(234, 179, 8, 0.4)' }}></i>
                <h2 className="text-4xl font-semibold italic uppercase mb-2 tracking-tighter transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>TACTICAL SCORE: {score}</h2>
                <p className="text-[10px] font-semibold tracking-[0.4em] mb-12 uppercase italic transition-colors" style={{ color: isDarkMode ? '#94a3b8' : '#334155' }}>Mission Synchronization Complete</p>
                <div className="grid grid-cols-2 gap-4 pb-12">
                    {missions.map(m => {
                        const isUnlocked = completedMissions.includes(m.id);
                        const medalColor = getMedalColor(m.difficulty);

                        return (
                            <div key={m.id} className={`p-6 rounded-[32px] border-2 flex flex-col items-center justify-center shadow-xl transition relative overflow-hidden`}
                                style={{
                                    backgroundColor: isUnlocked ? (isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.1)') : (isDarkMode ? 'rgba(15, 23, 42, 0.5)' : 'rgba(8, 145, 178, 0.05)'),
                                    borderColor: isUnlocked ? medalColor : (isDarkMode ? 'rgba(100, 116, 139, 0.3)' : 'rgba(8, 145, 178, 0.2)'),
                                    opacity: isUnlocked ? 1 : 0.5,
                                    transform: isUnlocked ? 'scale(1)' : 'scale(0.95)',
                                    boxShadow: isUnlocked ? `0 0 20px ${medalColor}40` : 'none'
                                }}>
                                <i className={`fas ${m.icon || 'fa-award'} text-4xl mb-3`} style={{ color: isUnlocked ? medalColor : (isDarkMode ? '#64748b' : '#cbd5e1') }}></i>
                                <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1 transition-colors" style={{ color: isDarkMode ? '#e2e8f0' : '#0c3a47' }}>{m.title.split(':')[0]}</p>
                                <p className="text-[8px] font-bold uppercase tracking-widest opacity-70" style={{ color: medalColor }}>{m.difficulty}</p>
                                {isUnlocked && <div className="absolute top-2 right-2 text-[8px] font-bold px-2 py-1 rounde-full bg-green-500 text-white rounded-full">EARNED</div>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
