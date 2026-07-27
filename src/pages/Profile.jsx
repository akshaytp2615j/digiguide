import React, { useState, useRef } from 'react';
import ThemeToggle from '../components/ThemeToggle';
import ScoreBoard from '../components/ScoreBoard';
import { useTheme } from '../context/ThemeContext';

export default function Profile({ displayName, score, rewards, onGo, logout, token, user }) {
    const { isDarkMode } = useTheme();
    const [scamAnalysis, setScamAnalysis] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const scamInputRef = useRef(null);

    const analyzeScam = async () => {
        const txt = scamInputRef.current.value.trim();
        if (!txt || !token) return;
        setIsThinking(true);
        setScamAnalysis(""); // Clear previous results
        
        try {
            const resResponse = await fetch('/api/gemini/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ text: txt })
            });

            if (!resResponse.ok) {
                throw new Error('Analysis failed');
            }

            const data = await resResponse.json();
            const res = data.result;

            if (res) {
                const cleanRes = res.trim().toUpperCase();
                if (cleanRes.includes("SCAM") && !cleanRes.includes("SAFE")) setScamAnalysis("SCAM");
                else if (cleanRes === "SCAM" || cleanRes.startsWith("SCAM") || cleanRes.endsWith("SCAM")) setScamAnalysis("SCAM");
                else if (cleanRes.includes("SAFE") && !cleanRes.includes("NOT SAFE")) setScamAnalysis("SAFE");
                else if (cleanRes === "SAFE" || cleanRes.startsWith("SAFE") || cleanRes.endsWith("SAFE")) setScamAnalysis("SAFE");
                else setScamAnalysis("ERROR");
            } else {
                setScamAnalysis("ERROR");
            }
        } catch (error) {
            console.error("Analysis server connection error:", error);
            setScamAnalysis("ERROR");
        } finally {
            setScamAnalysis(prev => prev || "ERROR");
            setIsThinking(false);
        }
    };

    return (
        <div className="h-full bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col w-full transition-colors duration-300">
            <div className="p-6 flex items-center justify-between shadow-lg shrink-0 z-10 relative transition-colors duration-300"
                style={{
                    backgroundColor: isDarkMode ? '#1e293b' : '#0891b2',
                }}>
                <div className="flex items-center">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mr-4 border-2 border-white overflow-hidden shadow-inner bg-cyan-100 dark:bg-slate-800">
                        <i className="fas fa-user-shield text-2xl text-cyan-600 dark:text-cyan-400"></i>
                    </div>
                    <div className="text-left">
                        <h2 className="text-lg font-black italic uppercase tracking-tighter text-white drop-shadow-md">{displayName}</h2>
                        <p className="text-[9px] font-bold uppercase opacity-90 tracking-wider text-white">Active Safety Cadet</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => onGo('levels')} className="text-white text-2xl hover:rotate-90 transition-transform p-1">
                        <i className="fas fa-times"></i>
                    </button>
                    <ThemeToggle />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto relative">
                {/* Background Grid Effect */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}></div>

                <div className="relative z-10">
                    <ScoreBoard 
                        score={score} 
                        rewards={rewards} 
                        onRewardsClick={() => onGo('reward')} 
                        isDarkMode={isDarkMode} 
                    />
                </div>

                <div className="p-4 space-y-3 font-semibold uppercase text-[10px] tracking-widest relative z-10">

                    {/* AI Safety Guardian with kid friendly styles */}
                    <div className="p-6 card-glass border-2 mb-6 rounded-3xl shadow-md transition-colors duration-300"
                        style={{
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.4)' : '#bae6fd',
                            backgroundColor: 'var(--card-bg)'
                        }}>
                        <p className="text-[10px] mb-3 uppercase italic font-bold tracking-widest flex items-center" style={{ color: isDarkMode ? '#06b6d4' : '#0284c7' }}>
                            <i className="fas fa-shield-alt mr-2 animate-pulse"></i>Safety Guardian Scanner
                        </p>
                        <textarea ref={scamInputRef} placeholder="Paste a message or link to check if it's safe..."
                            className="w-full border-2 p-4 rounded-2xl text-[10px] mb-3 outline-none h-24 font-semibold tracking-wide focus:border-cyan-400 transition-colors duration-300"
                            style={{
                                backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : '#ffffff',
                                borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.2)' : '#e2e8f0',
                                color: 'var(--text-primary)'
                            }} />
                        <button onClick={analyzeScam} disabled={isThinking} className="w-full py-4 text-white rounded-2xl text-[10px] font-black uppercase shadow-md disabled:opacity-50 active:scale-95 transition"
                            style={{
                                backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                            }}>
                            {isThinking ? "🔍 RUNNING SCAM SCANNER..." : "✓ Scan Message"}
                        </button>
                        {scamAnalysis && (
                            <div className="mt-4 p-5 border-4 rounded-3xl text-3xl font-black text-center uppercase tracking-widest animate-in zoom-in duration-300"
                                style={{
                                    backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                                    borderColor: scamAnalysis === 'SAFE' ? '#10b981' : scamAnalysis === 'SCAM' ? '#f97316' : '#ef4444',
                                    color: scamAnalysis === 'SAFE' ? '#10b981' : scamAnalysis === 'SCAM' ? '#f97316' : '#ef4444',
                                    boxShadow: scamAnalysis === 'SAFE' ? '0 0 15px rgba(16, 185, 129, 0.2)' : scamAnalysis === 'SCAM' ? '0 0 15px rgba(249, 115, 22, 0.2)' : '0 0 15px rgba(239, 68, 68, 0.2)'
                                }}>
                                <div className="mb-2">
                                    {scamAnalysis === 'SAFE' ? '✅ SAFE AND COOL!' : scamAnalysis === 'SCAM' ? '⚠️ WARNING! SCAM!' : '❓ SCAN ERROR'}
                                </div>
                                <p className="text-[10px] font-bold opacity-80 normal-case mt-1">
                                    {scamAnalysis === 'SAFE' ? "This message seems safe to read or click!" : scamAnalysis === 'SCAM' ? "Keep away! Do not share private info or click links!" : "We couldn't scan that. Let's try again!"}
                                </p>
                            </div>
                        )}
                    </div>

                    {[
                        { id: 'editProfile', label: '✏️ Edit Account Name', icon: 'fa-user-edit' },
                        { id: 'reward', label: '🏆 Rewards Chest', icon: 'fa-medal' },
                        { id: 'help', label: '❓ Help Center', icon: 'fa-question-circle' },
                        { id: 'feedback', label: '💬 Send Feedback', icon: 'fa-comment-alt' },
                        { id: 'contactUs', label: '📞 Contact HQ Support', icon: 'fa-headset' }
                    ].map(b => (
                        <button key={b.id} onClick={() => onGo(b.id)} className="w-full flex items-center justify-between p-4 rounded-2xl shadow-md transition border hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95"
                            style={{
                                backgroundColor: 'var(--card-bg)',
                                borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.2)' : '#e2e8f0',
                                color: 'var(--text-primary)'
                            }}>
                            <div className="flex items-center">
                                <i className={`fas ${b.icon} mr-4 text-sm`} style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
                                <span className="text-[10px] font-black uppercase text-left">{b.label}</span>
                            </div>
                            <i className="fas fa-chevron-right text-xs opacity-60"></i>
                        </button>
                    ))}

                    <div className="pt-6 border-t mt-6 transition-colors duration-300" style={{ borderColor: 'var(--border-color)' }}>
                        <p className="text-[9px] font-black mb-3 uppercase tracking-widest text-red-500">🚨 Emergency Contact</p>
                        <div className="p-4 rounded-2xl border-2 flex items-center justify-between"
                            style={{
                                backgroundColor: 'var(--card-bg)',
                                borderColor: isDarkMode ? 'rgba(239, 68, 68, 0.4)' : '#fca5a5'
                            }}>
                            <div className="font-bold text-left">
                                <p className="italic text-base text-red-500 uppercase">CYBER SECURITY CELL</p>
                                <p className="text-[9px] font-mono mt-0.5" style={{ color: 'var(--text-secondary)' }}>HELPLINE: 1930 / 100</p>
                            </div>
                            <button className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500 shadow-md transform hover:scale-105 active:scale-90 transition">
                                <i className="fas fa-phone-alt text-white text-sm"></i>
                            </button>
                        </div>
                    </div>

                    <button onClick={logout} className="w-full py-4 mt-6 border-2 font-black rounded-2xl uppercase hover:bg-red-500 hover:text-white active:scale-95 transition tracking-widest text-[10px] shadow-md"
                        style={{
                            borderColor: isDarkMode ? '#ef4444' : '#ef4444',
                            color: '#ef4444',
                            backgroundColor: 'transparent'
                        }}>
                        Sign Out Passport
                    </button>
                </div>
            </div>
        </div>
    );
}
