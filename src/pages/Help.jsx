import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Help({ onGo }) {
    const { isDarkMode } = useTheme();
    return (
        <div className="h-full flex flex-col p-8 overflow-y-auto w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            <div className="flex items-center mb-12 shrink-0">
                <button onClick={() => onGo('profile')} className="mr-4 transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}><i className="fas fa-arrow-left text-2xl"></i></button>
                <h1 className="text-3xl font-semibold italic tracking-tighter uppercase text-[20px] transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Knowledge Base</h1>
            </div>
            <div className="space-y-6 flex-1 pr-2">
                {[
                    { q: "How to engagement missions?", a: "Access your HQ, select a designated mission, and click 'Accept Challenge' to begin." },
                    { q: "What is the Score used for?", a: "Your score tracks your tactical safety knowledge. Higher scores unlock senior badges." },
                    { q: "Is AI Assistant always active?", a: "Yes, click the Robot icon anytime for immediate safety analysis." }
                ].map((f, i) => (
                    <div key={i} className="p-8 rounded-[35px] border-2 shadow-xl transition-colors"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.1)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                        }}>
                        <p className="font-semibold mb-3 uppercase text-xs tracking-tighter italic border-b pb-2 leading-none transition-colors" style={{
                            color: isDarkMode ? '#06b6d4' : '#0891b2',
                            borderBottomColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                        }}>{f.q}</p>
                        <p className="text-xs font-medium leading-relaxed tracking-wide lowercase first-letter:uppercase transition-colors" style={{ color: isDarkMode ? '#cbd5e1' : '#0c3a47' }}>{f.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
