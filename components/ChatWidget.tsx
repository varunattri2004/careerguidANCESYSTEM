'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        '👋 **Hi! I\'m CareerCompass AI**, your personal career counsellor.\n\nAsk me about careers, salaries, roadmaps, or what to do after 10th/12th!\n\n**Try:** "What should I do after 12th science?"',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (overrideMsg?: string) => {
    const msgToSend = overrideMsg || input.trim();
    if (!msgToSend || isLoading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: msgToSend }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msgToSend }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "Sorry, I couldn't process that. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Simple markdown rendering
  const renderMarkdown = (text: string) => {
    // Process markdown line by line
    const lines = text.split('\n');
    const html = lines
      .map((line) => {
        // Headers
        if (line.startsWith('### ')) return `<h4 style="font-size:0.9rem;font-weight:600;margin:8px 0 4px">${processInline(line.slice(4))}</h4>`;
        if (line.startsWith('## ')) return `<h3 style="font-size:1rem;font-weight:600;margin:10px 0 4px">${processInline(line.slice(3))}</h3>`;

        // Table rows
        if (line.startsWith('|') && line.endsWith('|')) {
          if (line.includes('---')) return '';
          const cells = line.split('|').filter(Boolean).map(c => c.trim());
          const isHeader = lines.indexOf(line) === lines.findIndex(l => l.startsWith('|'));
          const tag = isHeader ? 'th' : 'td';
          const style = isHeader
            ? 'padding:4px 8px;text-align:left;font-weight:600;font-size:0.8rem;border-bottom:1px solid var(--border-subtle);color:var(--text-muted)'
            : 'padding:4px 8px;font-size:0.8rem';
          return `<tr>${cells.map(c => `<${tag} style="${style}">${processInline(c)}</${tag}>`).join('')}</tr>`;
        }

        // Blockquotes
        if (line.startsWith('> ')) return `<div style="border-left:3px solid var(--accent-start);padding:4px 12px;margin:6px 0;font-size:0.8rem;color:var(--text-muted)">${processInline(line.slice(2))}</div>`;

        // List items
        if (line.match(/^[•\-\*] /)) return `<div style="display:flex;gap:6px;margin:2px 0;font-size:0.85rem"><span>•</span><span>${processInline(line.replace(/^[•\-\*] /, ''))}</span></div>`;
        if (line.match(/^\d+\. /)) {
          const num = line.match(/^(\d+)\./)?.[1];
          return `<div style="display:flex;gap:6px;margin:2px 0;font-size:0.85rem"><span style="color:var(--accent-start);font-weight:600">${num}.</span><span>${processInline(line.replace(/^\d+\. /, ''))}</span></div>`;
        }

        // Empty lines
        if (line.trim() === '') return '<div style="height:6px"></div>';

        return `<div style="font-size:0.85rem;line-height:1.5">${processInline(line)}</div>`;
      })
      .join('');

    // Wrap tables
    const withTables = html.replace(/(<tr>[\s\S]*?<\/tr>)+/g, (match) => {
      return `<table style="width:100%;border-collapse:collapse;margin:8px 0">${match}</table>`;
    });

    return withTables;
  };

  const processInline = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em style="color:var(--text-muted)">$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent-start);text-decoration:underline">$1</a>')
      .replace(/`([^`]+)`/g, '<code style="background:var(--bg-primary);padding:1px 6px;border-radius:4px;font-size:0.8rem">$1</code>');
  };

  return (
    <>
      {/* Chat Bubble */}
      {!isOpen && (
        <button
          id="chat-widget-toggle"
          onClick={() => setIsOpen(true)}
          className="chat-float pulse-glow"
          style={{
            position: 'fixed',
            bottom: 28,
            right: 28,
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            zIndex: 1000,
            boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
          }}
          aria-label="Open AI Career Chat"
        >
          💬
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          id="chat-widget-panel"
          style={{
            position: 'fixed',
            bottom: 28,
            right: 28,
            width: 400,
            maxWidth: 'calc(100vw - 32px)',
            height: 560,
            maxHeight: 'calc(100vh - 100px)',
            borderRadius: 20,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                }}
              >
                🧭
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'white' }}>
                  CareerCompass AI
                </div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)' }}>
                  Your AI Career Counsellor
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: 'none',
                borderRadius: 8,
                width: 32,
                height: 32,
                cursor: 'pointer',
                color: 'white',
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px 16px 8px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '10px 14px',
                    borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background:
                      msg.role === 'user'
                        ? 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))'
                        : 'var(--bg-card)',
                    color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                    fontSize: '0.85rem',
                    lineHeight: 1.5,
                    border: msg.role === 'assistant' ? '1px solid var(--border-subtle)' : 'none',
                  }}
                  dangerouslySetInnerHTML={
                    msg.role === 'assistant'
                      ? { __html: renderMarkdown(msg.content) }
                      : undefined
                  }
                >
                  {msg.role === 'user' ? msg.content : undefined}
                </div>
              </div>
            ))}

            {isLoading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '12px 18px',
                    borderRadius: '16px 16px 16px 4px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div
            style={{
              padding: '8px 16px',
              display: 'flex',
              gap: 6,
              overflowX: 'auto',
              flexShrink: 0,
            }}
          >
            {['After 12th?', 'Highest paying', 'Roadmap for CA'].map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 16,
                  border: '1px solid var(--border-subtle)',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: 'inherit',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-start)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              padding: '12px 16px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: 8,
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about any career..."
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 12,
                border: '1.5px solid var(--border-subtle)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: 'inherit',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--accent-start)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
            />
            <button
              onClick={() => sendMessage()}
              disabled={isLoading || !input.trim()}
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background:
                  isLoading || !input.trim()
                    ? 'var(--bg-card)'
                    : 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))',
                border: 'none',
                cursor: isLoading || !input.trim() ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                flexShrink: 0,
                transition: 'all 0.2s',
              }}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
