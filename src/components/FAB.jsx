import React from 'react';

export default function FAB({ onGo }) {
    return (
        <button onClick={() => onGo('chat')} className="fixed bottom-6 right-6 w-16 h-16 bg-red-700 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl animate-bounce z-50 border-4 border-black">
            <i className="fas fa-robot"></i>
        </button>
    );
}
