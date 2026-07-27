import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Contact({ onGo }) {
    const { isDarkMode } = useTheme();
    return (
        <div className="h-full flex flex-col p-8 overflow-y-auto w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            <div className="flex items-center mb-12 shrink-0">
                <button onClick={() => onGo('profile')} className="mr-4 transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}><i className="fas fa-arrow-left text-2xl"></i></button>
                <h1 className="text-3xl font-semibold italic tracking-tighter uppercase transition-colors" style={{ color: isDarkMode ? '#06b6d4' : '#0891b2' }}>Support HQ</h1>
            </div>
            <div className="space-y-6 flex-1">
                <div className="p-8 rounded-[40px] border flex items-center gap-6 shadow-2xl active:scale-95 transition cursor-pointer"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.1)',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                    }}>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg border-2 transition-colors"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.2)' : 'rgba(8, 145, 178, 0.2)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.5)',
                            color: isDarkMode ? '#06b6d4' : '#0891b2'
                        }}>
                        <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-[8px] transition-colors" style={{ color: isDarkMode ? '#94a3b8' : '#334155' }}>Signal Hub</p>
                        <p className="font-semibold italic text-lg tracking-tighter transition-colors" style={{ color: isDarkMode ? '#e2e8f0' : '#0c3a47' }}>SUPPORT@DIGI.IO</p>
                    </div>
                </div>
                <div className="p-8 rounded-[40px] border flex items-center gap-6 shadow-2xl active:scale-95 transition cursor-pointer"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(8, 145, 178, 0.1)',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)'
                    }}>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg border-2 transition-colors"
                        style={{
                            backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.2)' : 'rgba(8, 145, 178, 0.2)',
                            borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.5)' : 'rgba(8, 145, 178, 0.5)',
                            color: isDarkMode ? '#06b6d4' : '#0891b2'
                        }}>
                        <i className="fas fa-globe"></i>
                    </div>
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-[8px] transition-colors" style={{ color: isDarkMode ? '#94a3b8' : '#334155' }}>Neural Net</p>
                        <p className="font-semibold italic text-lg tracking-tighter transition-colors" style={{ color: isDarkMode ? '#e2e8f0' : '#0c3a47' }}>WWW.DIGIGUIDE.IO</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
