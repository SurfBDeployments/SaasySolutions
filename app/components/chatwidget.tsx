'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function ChatPage() {
    const [input, setInput] = useState('');
    const { messages, sendMessage, status, stop, error, regenerate } = useChat();
    const busy = status === 'submitted' || status === 'streaming';

    return (
        <main style={{ maxWidth: 480, margin: '0 auto', padding: 20 }}>
            <h1>SaaSy Assistant</h1>

            <div aria-live="polite">
                {messages.map((m) => (
                    <p key={m.id} style={{ whiteSpace: 'pre-wrap' }}>
                        <strong>{m.role === 'user' ? 'You' : 'Assistant'}: </strong>
                        {m.parts.map((p, i) =>
                            p.type === 'text' ? <span key={i}>{p.text}</span> : null
                        )}
                    </p>
                ))}
            </div>

            {error && (
                <p role="alert">
                    Something went wrong.{' '}
                    <button type="button" onClick={() => regenerate()}>Retry</button>
                </p>
            )}

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!input.trim() || busy) return;
                    sendMessage({ text: input });
                    setInput('');
                }}
                style={{ display: 'flex', gap: 8 }}
            >
                <input
                    aria-label="Message"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message"
                    style={{ flex: 1, padding: 12 }}
                />
                {busy ? (
                    <button key="stop" type="button" onClick={() => stop()}>Stop</button>
                ) : (
                    <button key="send" type="submit">Send</button>
                )}
            </form>
        </main>
    );
}