import React from 'react';
import Header from '../components/Header';
import { useTheme } from '../context/ThemeContext';

export default function Levels({ isKid, content, score, dailyTip, completedMissions, onGo }) {
    const { isDarkMode } = useTheme();

    return (
        <div className="h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
            <Header title="Missions" backTo="home" onGo={onGo} />
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="p-4 border border-[var(--border-color)] rounded-2xl mb-4 shadow-sm relative overflow-hidden transition-colors"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.1)' : 'rgba(8, 145, 178, 0.1)'
                    }}>
                    <div className="absolute top-0 right-0 p-2 opacity-5"><i className="fas fa-brain text-4xl"></i></div>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-1 italic transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>✨ AI Safety Intelligence</p>
                    <p className="text-sm font-semibold tracking-tight">"{dailyTip || "Analyzing current threat data..."}"</p>
                </div>
                {content?.missions?.map(m => (
                    <div key={m.id} onClick={() => onGo('levelSummary', m)} className="p-5 rounded-3xl shadow-lg border-2 transition transform active:scale-95 flex flex-col"
                        style={{
                            backgroundColor: completedMissions.includes(m.id) 
                                ? (isDarkMode ? 'rgba(78, 205, 196, 0.1)' : 'rgba(78, 205, 196, 0.1)')
                                : 'var(--card-bg)',
                            borderColor: completedMissions.includes(m.id) ? '#4ecdc4' : 'var(--border-color)'
                        }}>
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-semibold uppercase px-2 py-1 rounded shadow text-white transition-colors"
                                style={{
                                    backgroundColor: m.difficulty === 'Hard' 
                                        ? (isDarkMode ? '#06b6d4' : '#0891b2')
                                        : (isDarkMode ? '#475569' : '#64748b')
                                }}>
                                {m.difficulty}
                            </span>
                            {completedMissions.includes(m.id) && <i className="fas fa-check-circle text-green-500 text-lg"></i>}
                        </div>
                        <div className="flex items-center">
                            <i className={`${m.icon} text-3xl mr-4`} style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
                            <h3 className="font-semibold uppercase text-sm tracking-tighter">{m.title}</h3>
                        </div>
                    </div>
                ))}
                <div onClick={() => onGo('chat')} className="p-6 rounded-3xl border-4 border-dashed transition transform active:scale-95 flex items-center gap-4 cursor-pointer"
                    style={{
                        backgroundColor: 'var(--card-bg)',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.3)'
                    }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-colors"
                        style={{
                            backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2'
                        }}>
                        <i className="fas fa-robot text-xl"></i>
                    </div>
                    <div>
                        <h3 className="font-semibold uppercase text-sm tracking-tighter">AI Assistant Support</h3>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[8px] transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Neural Risk Monitoring</p>
                    </div>
                </div>
                <div className="h-24 shrink-0"></div>
            </div>
        </div>
    );
}
