'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { MessageSquare, X, Clock } from 'lucide-react';

const MAX_MESSAGES = 6;

export default function SaaSyChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');

    const { messages, sendMessage, status, stop } = useChat();

    const isLoading = status === 'submitted' || status === 'streaming';
    const userMessageCount = messages.filter((m) => m.role === 'user').length;
    const isLimitReached = userMessageCount >= MAX_MESSAGES;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLimitReached || isLoading) return;
        sendMessage({ text: input });
        setInput('');
    };

    if (!isOpen) {
        return (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 inline-flex h-fit w-fit cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium leading-none text-white shadow-lg transition-colors hover:bg-slate-800"
            >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span style={{ padding: '10px' }}>Ask SaaSy Assistant</span>
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex h-125 w-90 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl mobilechat">
            {/* Header */}
            <div className="flex items-start justify-between bg-slate-800 px-4 py-3 text-white">
                <div style={{ padding: '20px' }}>
                    <span className="text-lg font-semibold leading-tight pl-3 pt-3 py-8  text-white">SaaSy Assistant</span>
                    <p className="chatsubtext">Answers from our product info</p>
                </div>
                <button
                    type="button"
                    id="close"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="cursor-pointer border-0 p-3 mt-6 mb-6 text-white hover:bg-slate-700 hover:text-slate" style={{

                        border: 'none!important'
                    }}
                >
                    <X className="h-6 w-6" style={{
                        margin: '10px',

                    }} />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" style={{ padding: '20px' }}>
                <div className="mr-6 rounded-xl p-8 bg-slate-200 text-slate-800 mb-3 mt-3" style={{
                    padding: '8px',
                    margin: '10px',
                    width: 'fit-content'
                }}>
                    Hi! I can answer questions about SaaSy Solutions products. Try a suggestion below or ask your own.
                </div>

                {messages.map((m) => (
                    <div
                        key={m.id}
                        className={`rounded-xl p-3 ${m.role === 'user' ? 'ml-6 bg-indigo-500 text-white' : 'mr-6 bg-slate-100 text-slate-800'

                            }`}
                        style={{
                            padding: '8px',
                            margin: '10px',
                            width: 'fit-content'
                        }}

                    >
                        {m.parts.map((part, i) =>
                            part.type === 'text' ? <span key={i}>{part.text}</span> : null
                        )}
                    </div>
                ))}

                {isLimitReached && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900" style={{ padding: '10px', margin: '10px' }}>
                        <div className="flex items-center gap-1.5 font-semibold">
                            <Clock className="h-4 w-4 shrink-0" />
                            Message limit reached
                        </div>
                        <p className="mt-1 text-xs">
                            You&apos;ve used all your questions for now. Please try again in a few minutes.
                        </p>
                        <a
                            href="/products"
                            className="mt-2 inline-block rounded-lg border border-slate-800 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-50"
                            style={{ padding: '8px', margin: '5px' }}
                        >
                            Browse products
                        </a>
                    </div>
                )}
            </div>

            {/* Quick Suggestions */}
            {!isLimitReached && (
                <div className="flex gap-2 px-4 pb-4 mb-3" style={{ padding: '10px' }}>
                    {['Compare products', 'How does pricing work?'].map((prompt) => (
                        <button
                            key={prompt}
                            type="button"
                            onClick={() => sendMessage({ text: prompt })}
                            className="flex-1 cursor-pointer rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                        >
                            {prompt}
                        </button>
                    ))}
                </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="border-t border-slate-200 p-3" style={{ padding: '10px' }}>
                <div className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLimitReached}
                        placeholder={isLimitReached ? 'Chat paused for now' : 'Ask about our products'}
                        className="flex-1 rounded-sm border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 bg-slate disabled:bg-slate-100"
                        style={{ height: 'fit-content', backgroundColor: '#ffffff' }}
                    />
                    {isLoading ? (
                        <button
                            type="button"
                            onClick={stop}
                            className="cursor-pointer rounded-sm border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                            style={{ height: 'fit-content' }}
                        >
                            Stop
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={isLimitReached}
                            className="cursor-pointer rounded-sm border border-slate-300 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            style={{ height: 'fit-content' }}
                        >
                            Send
                        </button>
                    )}
                </div>
                <p className="chatdisclaimer">AI can make mistakes. Check important details.</p>
            </form>
        </div>
    );
}