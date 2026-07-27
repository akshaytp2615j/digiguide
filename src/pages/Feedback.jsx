import React, { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Feedback({ token, user, onGo }) {
    const { isDarkMode } = useTheme();
    const feedbackRef = useRef(null);
    const [isThinking, setIsThinking] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const subFeed = async () => {
        const textVal = feedbackRef.current.value.trim();
        if (!textVal) return;
        
        setIsThinking(true);
        setError('');
        setSuccess(false);

        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: (user && user.displayName) || 'Student Agent',
                    email: `${(user && user.username) || 'student'}@digiguide.com`,
                    message: textVal,
                    userId: user && user._id
                })
            });

            if (res.ok) {
                setSuccess(true);
                feedbackRef.current.value = '';
                setTimeout(() => {
                    onGo('profile');
                }, 1500);
            } else {
                throw new Error('Unable to send feedback');
            }
        } catch (e) {
            console.error("Feedback submit error:", e);
            setError('Failed to dispatch feedback to commander base! 📡');
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <div className="h-full p-8 flex flex-col w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            <div className="flex items-center mb-12 shrink-0">
                <button onClick={() => onGo('profile')} className="mr-4 transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}><i className="fas fa-arrow-left text-2xl"></i></button>
                <h1 className="text-3xl font-semibold italic tracking-tighter uppercase transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Feedback</h1>
            </div>
            
            <div className="space-y-8 flex-1 overflow-y-auto">
                <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed text-center transition-colors" style={{ color: isDarkMode ? '#94a3b8' : '#334155' }}>
                    Operational reports help us upgrade safety protocols. Tell us your ideas!
                </p>
                
                {success && (
                    <div className="p-4 bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold rounded-2xl text-center text-xs animate-bounce">
                        🚀 Feedback Sent! Returning to Base...
                    </div>
                )}

                {error && (
                    <div className="p-4 bg-rose-100 border border-rose-300 text-rose-800 font-bold rounded-2xl text-center text-xs">
                        {error}
                    </div>
                )}

                <textarea 
                    ref={feedbackRef} 
                    placeholder="WRITE YOUR FEEDBACK HERE..." 
                    className="w-full h-48 p-6 rounded-[30px] outline-none font-bold text-xs tracking-wider border-2 transition-colors resize-none shadow-md"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : '#ffffff',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : '#e2e8f0',
                        color: 'var(--text-primary)'
                    }} 
                />
                
                <button 
                    onClick={subFeed} 
                    disabled={isThinking || success}
                    className="w-full py-5 rounded-3xl font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition text-xs border-2 disabled:opacity-50 text-white"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        borderColor: isDarkMode ? '#06b6d4' : '#0891b2'
                    }}
                >
                    {isThinking ? "DISPATCHING REPORT..." : "Submit Sync Report"}
                </button>
            </div>
        </div>
    );
}
