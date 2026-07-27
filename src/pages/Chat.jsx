import React, { useState, useEffect, useRef } from 'react';
import MessageBubble from '../components/MessageBubble';
import { useTheme } from '../context/ThemeContext';

export default function Chat({ token, user, ageGroup, onGo }) {
    const { isDarkMode } = useTheme();
    const [chatMessages, setChatMessages] = useState([]);
    const [isThinking, setIsThinking] = useState(false);
    const [error, setError] = useState('');
    const chatRef = useRef(null);
    const inputRef = useRef(null);

    // Fetch message history from backend
    useEffect(() => {
        if (!token) return;

        const fetchChats = async () => {
            try {
                const res = await fetch('/api/gemini/chat', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setChatMessages(data);
                } else {
                    setError('Unable to load chat history 🤖');
                }
            } catch (err) {
                console.error("Fetch chats error:", err);
                setError('Problem contacting safety base! 📡');
            }
        };

        fetchChats();
    }, [token]);

    // Scroll to bottom on updates
    useEffect(() => {
        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }, [chatMessages, isThinking]);

    const handleSend = async (msg) => {
        if (!msg || isThinking || !token) return;
        setIsThinking(true);
        setError('');

        // Optimistic UI for smooth kids interaction
        const tempUserMsg = { 
            _id: Date.now().toString(), 
            sender: 'user', 
            text: msg, 
            createdAt: new Date().toISOString(),
            ageGroup: ageGroup || 'kid' 
        };
        setChatMessages(prev => [...prev, tempUserMsg]);

        try {
            const res = await fetch('/api/gemini/chat', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ text: msg, ageGroup: ageGroup || 'kid' })
            });

            if (!res.ok) {
                throw new Error('Signal lost!');
            }

            const data = await res.json();
            
            // Re-sync correct databases list from back-end
            setChatMessages(prev => {
                // Filter out the optimistic message and replace with registered database record
                const filtered = prev.filter(m => m._id !== tempUserMsg._id);
                return [...filtered, data.userMessage, data.aiMessage];
            });
        } catch (err) {
            console.error("Chat dispatch error:", err);
            setError('Signal lost with Pixel. Let\'s try again! ☄️');
            // Add error indicator
            setChatMessages(prev => [
                ...prev, 
                { 
                    _id: (Date.now() + 1).toString(), 
                    sender: 'ai', 
                    text: "Sorry, I lost my connection. Click re-send!", 
                    createdAt: new Date().toISOString() 
                }
            ]);
        } finally {
            setIsThinking(false);
        }
    };

    const send = (e) => {
        e.preventDefault();
        const val = inputRef.current.value.trim();
        if (val) {
            handleSend(val);
            inputRef.current.value = '';
        }
    };

    return (
        <div className="h-full flex flex-col w-full transition-colors duration-300" style={{
            backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
            color: isDarkMode ? '#e2e8f0' : '#0c3a47'
        }}>
            {/* Header section styled elegantly for kids */}
            <div className="p-6 flex items-center shadow-xl shrink-0 transition-colors" style={{
                backgroundColor: isDarkMode ? 'rgba(6, 182, 212, 0.15)' : '#0891b2',
                borderBottomColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(8, 145, 178, 0.3)',
                borderBottomWidth: '2px'
            }}>
                <button onClick={() => onGo('levels')} className="mr-4 text-white hover:scale-110 active:scale-90 transition-transform">
                    <i className="fas fa-arrow-left text-2xl"></i>
                </button>
                <div className="flex items-center text-white">
                    <i className="fas fa-robot text-2xl mr-3 animate-pulse"></i>
                    <h1 className="text-xl font-bold uppercase tracking-wider">Mascot Pixel Chat</h1>
                </div>
            </div>

            <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="p-4 rounded-3xl text-center select-none font-bold text-xs border-2 shadow-inner transition-colors duration-300"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.5)' : '#e0f2fe',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : '#bae6fd',
                        color: isDarkMode ? '#cbd5e1' : '#0369a1'
                    }}>
                    🤖 Pixel Security Bot is Online. Ask about safety online!
                </div>

                {error && (
                    <div className="p-3 bg-red-100 text-red-700 text-xs font-bold rounded-xl text-center">
                        {error}
                    </div>
                )}

                {chatMessages.map(m => (
                    <MessageBubble key={m._id || m.id} message={m} isDarkMode={isDarkMode} />
                ))}

                {isThinking && (
                    <div className="flex items-center gap-2 animate-pulse text-xs font-bold italic text-cyan-500 ml-4 font-mono">
                        <i className="fas fa-brain animate-spin"></i> Pixel is thinking...
                    </div>
                )}
            </div>

            <form onSubmit={send} className="p-6 flex gap-3 transition-colors" style={{
                backgroundColor: isDarkMode ? '#0f172a' : '#f0f9ff',
                borderTopColor: isDarkMode ? 'rgba(6, 182, 212, 0.2)' : 'rgba(8, 145, 178, 0.2)',
                borderTopWidth: '2px'
            }}>
                <input 
                    ref={inputRef} 
                    type="text" 
                    placeholder="ASK PIXEL A QUESTION..." 
                    className="flex-1 p-4 rounded-2xl text-[11px] font-black outline-none tracking-widest shadow-inner border-2 transition-all duration-300"
                    style={{
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : '#ffffff',
                        borderColor: isDarkMode ? 'rgba(6, 182, 212, 0.3)' : '#e2e8f0',
                        color: 'var(--text-primary)'
                    }}
                />
                <button type="submit" className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl active:scale-90 transition text-white" style={{
                    backgroundColor: isDarkMode ? '#06b6d4' : '#0891b2',
                }}>
                    <i className="fas fa-paper-plane text-lg"></i>
                </button>
            </form>
        </div>
    );
}
