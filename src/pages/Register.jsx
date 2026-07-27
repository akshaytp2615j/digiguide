import React, { useState } from 'react';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';

export default function Register({ onRegister, onGoToLogin }) {
    const { isDarkMode } = useTheme();
    const [username, setUsername] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [password, setPassword] = useState('');
    const [ageGroup, setAgeGroup] = useState('kid'); // default to 'kid'
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!username.trim() || !displayName.trim() || !password.trim()) {
            setError('Please fill in all details! 📝');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    username: username.toLowerCase().trim(), 
                    displayName: displayName.trim(), 
                    password, 
                    ageGroup 
                })
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'Registration failed!');
            }
            onRegister(data);
        } catch (err) {
            setError(err.message || 'Something went wrong. Try another username! ❌');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-[var(--bg-primary)] overflow-y-auto w-full relative transition-colors duration-300">
            <div className="absolute top-4 right-4 z-20">
                <ThemeToggle />
            </div>

            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="mb-4 w-20 h-20 rounded-full flex items-center justify-center shadow-xl border-2 transition-colors duration-300"
                style={{
                    backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.15)' : 'rgba(8, 145, 178, 0.15)',
                    borderColor: isDarkMode ? '#06b6d4' : '#0891b2',
                }}>
                <i className={`fas fa-id-card text-4xl`} style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}></i>
            </div>

            <h1 className="text-4xl font-black mb-2 tracking-tighter italic drop-shadow-md">
                <span style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>DIGI</span> PASSPORT
            </h1>
            <p className="text-[var(--text-secondary)] mb-6 uppercase tracking-[0.2em] text-[9px] font-bold">New Agent Registration</p>

            <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 p-6 rounded-3xl border-2 card-glass transition-colors duration-300"
                style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                }}>
                
                {error && (
                    <div className="p-3 bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-300">
                        {error}
                    </div>
                )}

                <div className="text-left">
                    <label className="block text-[10px] font-black uppercase tracking-wider mb-2" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>
                        👤 Secret Agent Username
                    </label>
                    <input 
                        type="text" 
                        placeholder="CHOOSE A UNIQUE NICKNAME..." 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-4 rounded-xl text-[10px] font-semibold outline-none tracking-widest shadow-inner border-2 transition-colors duration-300"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.05)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.2)',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div className="text-left">
                    <label className="block text-[10px] font-black uppercase tracking-wider mb-2" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>
                        📛 Agent Display Name
                    </label>
                    <input 
                        type="text" 
                        placeholder="YOUR REAL OR COOL NICKNAME..." 
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full p-4 rounded-xl text-[10px] font-semibold outline-none tracking-widest shadow-inner border-2 transition-colors duration-300"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.05)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.2)',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div className="text-left">
                    <label className="block text-[10px] font-black uppercase tracking-wider mb-2" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>
                        🔑 Secret Passport Code
                    </label>
                    <input 
                        type="password" 
                        placeholder="CREATE SECURE PASSWORD..." 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-4 rounded-xl text-[10px] font-semibold outline-none tracking-widest shadow-inner border-2 transition-colors duration-300"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.05)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.2)',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div className="text-left">
                    <label className="block text-[10px] font-black uppercase tracking-wider mb-2" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>
                        🛡️ Select Safety Squad
                    </label>
                    <div className="grid grid-cols-2 gap-3 text-center">
                        <div 
                            onClick={() => setAgeGroup('kid')}
                            className={`p-3 rounded-xl border-2 cursor-pointer font-bold transition duration-200 active:scale-95 flex flex-col justify-center items-center ${ageGroup === 'kid' ? 'text-white' : ''}`}
                            style={{
                                backgroundColor: ageGroup === 'kid' ? (isDarkMode ? '#06b6d4' : '#0891b2') : 'transparent',
                                borderColor: isDarkMode ? '#06b6d4' : '#0891b2',
                                color: ageGroup === 'kid' ? '#fff' : 'var(--text-primary)'
                            }}
                        >
                            <span className="text-lg">👶</span>
                            <span className="text-[9px] uppercase tracking-wider">Kids' Crew</span>
                        </div>
                        <div 
                            onClick={() => setAgeGroup('elder')}
                            className={`p-3 rounded-xl border-2 cursor-pointer font-bold transition duration-200 active:scale-95 flex flex-col justify-center items-center ${ageGroup === 'elder' ? 'text-white' : ''}`}
                            style={{
                                backgroundColor: ageGroup === 'elder' ? (isDarkMode ? '#06b6d4' : '#0891b2') : 'transparent',
                                borderColor: isDarkMode ? '#06b6d4' : '#0891b2',
                                color: ageGroup === 'elder' ? '#fff' : 'var(--text-primary)'
                            }}
                        >
                            <span className="text-lg">👴</span>
                            <span className="text-[9px] uppercase tracking-wider">Elders' Squad</span>
                        </div>
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 text-[11px] font-black tracking-widest uppercase rounded-2xl active:scale-95 transition shadow-lg text-white disabled:opacity-50"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                    }}
                >
                    {loading ? '🚀 CREATING...' : '✨ CREATE MY PASSPORT'}
                </button>
            </form>

            <div className="mt-6 flex flex-col items-center">
                <p className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Already registered?</p>
                <button
                    onClick={onGoToLogin}
                    className="mt-2 text-xs font-black uppercase tracking-wide transition-colors"
                    style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}
                >
                    🔑 LOG IN WITH EXISTING PASSPORT
                </button>
            </div>
        </div>
    );
}
