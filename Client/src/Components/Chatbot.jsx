import React, { useState, useEffect, useRef } from 'react';
import { useAuthContext } from '../hooks/UseAuthContext'; // adjust path if needed

const Chatbot = () => {
    const { user } = useAuthContext();
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I am PetFinds Assistant. Ask me anything about pets or adoption!' },
    ]);
    const endRef = useRef(null);

    // Keep the newest message in view
    useEffect(() => {
        endRef.current?.scrollIntoView({ block: 'nearest' });
    }, [messages, loading, isOpen]);

    const sendMessage = async (e) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed || loading) return;

        setMessages([...messages, { role: 'user', content: trimmed }]);
        setInput('');
        setLoading(true);

        try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/chat`, {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {}),
            },
            body: JSON.stringify({ message: trimmed, history: messages }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to get response');
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
        } catch (err) {
        console.error('Chatbot Error:', err);
        setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: err.message || 'Sorry, something went wrong. Please try again.' },
        ]);
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-[900] flex flex-col items-end gap-2.5 text-[#1d2b29]">
        {isOpen && (
            <div className="box-border flex h-[min(480px,calc(100vh-100px))] w-[min(350px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-solid border-[#d5e5e0] bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#14544c] px-4 py-3.5 font-bold text-white">
                <span><i className="fa fa-paw"></i> PawFinds Assistant</span>
                <button type="button" aria-label="Close chat" className="cursor-pointer border-0 bg-transparent text-white" onClick={() => setIsOpen(false)}>✕</button>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-[#e6f2ee] p-3.5" aria-live="polite">
                {messages.map((msg, i) => (
                <div key={i} className={`max-w-[85%] whitespace-pre-wrap break-words px-3.5 py-2.5 text-sm leading-normal ${
                    msg.role === 'user'
                    ? 'self-end rounded-2xl rounded-br-sm bg-[#f2a93b]'
                    : 'self-start rounded-2xl rounded-bl-sm bg-white'
                }`}>{msg.content}</div>
                ))}
                {loading && <div className="self-start rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm">Thinking...</div>}
                <div ref={endRef} />
            </div>

            <form className="flex gap-2 border-0 border-t border-solid border-[#d5e5e0] p-2.5" onSubmit={sendMessage}>
                <input
                value={input}
                className="min-w-0 flex-1 rounded-full border border-solid border-[#b9d3cc] px-3.5 py-2.5 focus:outline-2 focus:outline-[#f2a93b]"
                aria-label="Your message"
                placeholder="Ask about pets or adoption"
                onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="cursor-pointer rounded-full border-0 bg-[#14544c] px-4 py-2.5 font-bold text-white disabled:cursor-default disabled:opacity-50" disabled={loading || !input.trim()}>Send</button>
            </form>
            </div>
        )}

        <div className="relative">
            {!isOpen && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[#f2a93b] opacity-75 motion-reduce:hidden" />
            )}

            <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative cursor-pointer rounded-full border-0 bg-[#14544c] px-5 py-3 font-bold text-white shadow-lg transition-transform hover:scale-110 hover:bg-[#0e3f39]"
            >
            <i className={`fa fa-paw mr-2 inline-block ${isOpen ? '' : 'animate-bounce motion-reduce:animate-none'}`}></i>
            {isOpen ? 'Close chat' : 'Chat with AI'}
            </button>
        </div>
        </div>
    );
};

export default Chatbot;