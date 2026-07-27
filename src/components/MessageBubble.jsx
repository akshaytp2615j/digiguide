import React from 'react';

export default function MessageBubble({ message, isDarkMode }) {
    const isUser = message.sender === 'user';
    
    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            {/* Avatar for AI */}
            {!isUser && (
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mr-3 border-2 shadow-md bg-cyan-100 border-cyan-300">
                    <i className="fas fa-robot text-lg text-cyan-600"></i>
                </div>
            )}
            
            <div className={`max-w-[75%] p-4 rounded-3xl shadow-md border-2 transition-all duration-300`}
                style={{
                    backgroundColor: isUser 
                        ? (isDarkMode ? 'rgba(6, 182, 212, 0.25)' : '#e0f2fe') 
                        : (isDarkMode ? 'rgba(30, 41, 59, 0.8)' : '#ffffff'),
                    borderColor: isUser 
                        ? (isDarkMode ? '#06b6d4' : '#bae6fd') 
                        : (isDarkMode ? 'rgba(6, 182, 212, 0.3)' : '#e2e8f0'),
                    borderRadius: isUser ? '24px 24px 4px 24px' : '24px 24px 24px 4px',
                    color: isDarkMode ? '#e2e8f0' : '#0f172a'
                }}>
                <p className="text-xs font-semibold leading-relaxed tracking-wide select-text">
                    {message.text}
                </p>
                <div className="text-[7px] text-right font-bold opacity-60 mt-1 uppercase tracking-widest font-mono">
                    {message.createdAt ? new Date(message.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Just now'}
                </div>
            </div>

            {/* Avatar for User */}
            {isUser && (
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 ml-3 border-2 shadow-md bg-purple-100 border-purple-300">
                    <i className="fas fa-user-ninja text-lg text-purple-600"></i>
                </div>
            )}
        </div>
    );
}
