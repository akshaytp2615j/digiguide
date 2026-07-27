import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function GameScreen({ game, difficulty, onBackToMissions, onBackToLesson, onChat, onComplete }) {
    const { isDarkMode } = useTheme();
    const [feedback, setFeedback] = useState("");
    const [answered, setAnswered] = useState(false);

    // Calculate points based on difficulty
    const getPoints = () => {
        switch (difficulty) {
            case 'Easy': return 1;
            case 'Medium': return 2;
            case 'Hard': return 3;
            default: return 1;
        }
    };

    const points = getPoints();

    const solve = (opt) => {
        const correctAnswers = [
            game.a, "No", "It's a scam", "Never share OTP", "Ignore and close",
            "No, increases risk", "Only verified friends", "No, it's a phishing scam"
        ];
        // Simple logic from original
        if (correctAnswers.includes(opt) || opt === game.a) {
            setFeedback("SUCCESS: MISSION ACCOMPLISHED.");
            setAnswered(true);
            setTimeout(() => {
                // Call completeTask and then go back to missions
                onComplete();
                // Navigate back to missions list
                setTimeout(() => {
                    onBackToMissions();
                }, 500);
            }, 2000);
        } else {
            setFeedback("BREACH: ACCESS DENIED. RETRY.");
            setAnswered(true);
            setTimeout(() => {
                setFeedback("");
                setAnswered(false);
            }, 2000);
        }
    };

    return (
        <div className="h-full bg-[var(--bg-primary)] text-[var(--text-primary)] p-8 flex flex-col relative overflow-y-auto transition-colors duration-300">
            <div className="flex items-center justify-between shrink-0 mb-6 pb-4 transition-colors" style={{ borderBottomColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)', borderBottomWidth: '2px' }}>
                <button onClick={onBackToLesson} className="flex items-center font-semibold uppercase text-[10px] tracking-widest px-5 py-2.5 rounded-full border shadow-lg active:scale-95 transition"
                    style={{
                        color: isDarkMode ? '#06b6d4' : '#0891b2',
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.1)',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.3)'
                    }}>
                    <i className="fas fa-arrow-left mr-2"></i> Back to Lesson
                </button>
                <div className="text-center">
                    <p className="text-[10px] uppercase tracking-widest font-bold transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Mission Status</p>
                    <p className="text-2xl font-black text-yellow-500">{answered ? '✓' : '?'}</p>
                </div>
                <button onClick={onChat} className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 animate-pulse transition-colors"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        borderColor: isDarkMode ? '#0891b2' : '#06b6d4'
                    }}>
                    <i className="fas fa-robot text-xl text-white"></i>
                </button>
            </div>

            <div className="w-full h-3 rounded-full mb-10 overflow-hidden border shadow-inner transition-colors"
                style={{
                    backgroundColor: isDarkMode ? '#334155' : '#e0f2fe',
                    borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                }}>
                <div className="h-full w-[65%] transition-all"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        boxShadow: isDarkMode ? '0 0 10px rgba(6, 182, 212, 0.5)' : '0 0 10px rgba(8, 145, 178, 0.5)'
                    }}></div>
            </div>

            <div className="mb-10 shrink-0">
                <h2 className="text-[10px] font-semibold uppercase tracking-[0.6em] mb-4 text-center text-[8px] transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Operational Engagement</h2>
                <h3 className="text-2xl font-semibold uppercase italic tracking-tighter leading-tight text-center px-4 py-3 transition-colors" style={{
                    borderLeftColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.5)',
                    borderRightColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.5)',
                    borderLeftWidth: '4px',
                    borderRightWidth: '4px'
                }}>{game.q}</h3>
            </div>

            <div className="space-y-5 mb-10">
                {game.opts.map(o => (
                    <button key={o} onClick={() => solve(o)} disabled={answered} className="w-full p-6 border-4 rounded-[30px] text-left font-semibold text-lg transition uppercase shadow-2xl tracking-tighter leading-tight active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                            backgroundColor: 'var(--card-bg)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)',
                            color: 'var(--text-primary)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.borderColor = isDarkMode ? 'rgba(6, 182, 212, 0.7)' : 'rgba(8, 145, 178, 0.7)';
                            e.target.style.backgroundColor = isDarkMode ? 'rgba(51, 65, 85, 0.8)' : 'rgba(8, 145, 178, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.borderColor = isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)';
                            e.target.style.backgroundColor = 'var(--card-bg)';
                        }}>
                        {o}
                    </button>
                ))}
            </div>

            {feedback && (
                <div className="p-8 rounded-[45px] border-4 text-center font-semibold shadow-2xl animate-in slide-in-from-bottom-10 duration-500 transition-colors"
                    style={{
                        backgroundColor: feedback.includes('SUCCESS') ? (isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.15)') : (isDarkMode ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.15)'),
                        borderColor: feedback.includes('SUCCESS') ? '#10b981' : '#ef4444',
                        color: feedback.includes('SUCCESS') ? '#10b981' : '#ef4444'
                    }}>
                    <p className="text-2xl italic mb-4 uppercase tracking-tighter leading-tight">{feedback}</p>
                    {feedback.includes('SUCCESS') && <div className="animate-bounce"><i className="fas fa-award text-8xl text-yellow-500 mb-4" style={{ textShadow: '0 0 20px rgba(234, 179, 8, 0.5)' }}></i><p className="text-[10px] uppercase tracking-[0.3em] font-semibold" style={{ color: isDarkMode ? '#e0f2fe' : '#0c3a47' }}>+{points} PTS RECORDED</p></div>}
                </div>
            )}

            <button onClick={onBackToMissions} className="w-full mt-auto py-8 font-semibold uppercase text-[10px] tracking-[0.5em] transition-colors hover:opacity-70"
                style={{
                    color: isDarkMode ? '#06b6d4' : '#0891b2'
                }}>
                Return to Mission Control
            </button>
        </div>
    );
}
