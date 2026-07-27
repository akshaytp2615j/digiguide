import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function EditProfile({ displayName: initialDisplayName, token, user, onGo, setDisplayName }) {
    const { isDarkMode } = useTheme();
    const [name, setName] = useState(initialDisplayName);
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!name.trim()) return;

        setLoading(true);
        if (typeof setDisplayName === 'function') {
            await setDisplayName(name.toUpperCase());
        }
        setLoading(false);
        onGo('profile');
    };

    return (
        <div className="h-full p-8 flex flex-col w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            <div className="flex items-center mb-12 shrink-0">
                <button onClick={() => onGo('profile')} className="mr-4 transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}><i className="fas fa-arrow-left text-2xl"></i></button>
                <h1 className="text-3xl font-semibold italic tracking-tighter uppercase transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Settings</h1>
            </div>
            
            <div className="space-y-8 flex-1 overflow-y-auto text-center">
                <div className="w-24 h-24 rounded-full mx-auto flex items-center justify-center border-2 mb-4 shadow-xl transition-colors bg-cyan-100 dark:bg-slate-800"
                    style={{
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : '#bae6fd'
                    }}>
                    <i className="fas fa-camera text-2xl transition-colors text-cyan-600 dark:text-cyan-400"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest mb-10 transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Kid Agent Avatar Active</p>
                
                <div className="text-left">
                    <label className="text-[10px] font-black uppercase tracking-widest block ml-1 mb-2 transition-colors" style={{ color: isDarkMode ? '#94a3b8' : '#334155' }}>Guardian Handle</label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value.toUpperCase())} 
                        className="w-full p-4 rounded-2xl font-bold uppercase tracking-wider border-2 outline-none transition-colors"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : '#ffffff',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : '#e2e8f0',
                            color: 'var(--text-primary)'
                        }} 
                    />
                </div>
                
                <button 
                    onClick={handleSave} 
                    disabled={loading}
                    className="w-full py-5 text-white rounded-3xl font-black uppercase shadow-2xl active:scale-95 transition mt-8 tracking-widest text-[11px] border-2 disabled:opacity-50"
                    style={{
                        backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                        borderColor: isDarkMode ? '#06b6d4' : '#0891b2'
                    }}
                >
                    {loading ? 'STORING...' : 'Save Sync Settings'}
                </button>
            </div>
        </div>
    );
}
