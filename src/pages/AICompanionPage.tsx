import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';

interface ChatMsg {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  source?: string;
}

const INITIAL_MESSAGES: ChatMsg[] = [
  {
    id: 'm1',
    sender: 'ai',
    text: "Welcome back, Nithish! I noticed you're on Mission 13 (Python Closures). Would you like a step-by-step trace, a grounded answer from your PDF notes, or a 3-question mini-quiz?",
  },
  {
    id: 'm2',
    sender: 'user',
    text: 'Explain why we need the nonlocal keyword inside a closure counter.',
  },
  {
    id: 'm3',
    sender: 'ai',
    text: "In Python, assigning count += 1 inside an inner function creates a new local variable unless you declare nonlocal count, which tells Python to mutate the enclosing scope's binding.",
    source: 'Source: Python Closures Guide · Page 4',
  },
];

export const AICompanionPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMsg[]>(INITIAL_MESSAGES);
  const [prompt, setPrompt] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, 'up' | 'down'>>({});

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const replyText = trimmed.toLowerCase().includes('quiz')
      ? 'Generated a 5-question Python Closures & Scope quiz! Question 1: What scope does nonlocal bind to? (Hint: Nearest enclosing def, excluding global).'
      : trimmed.toLowerCase().includes('weak')
      ? 'Based on your recent quizzes, focusing 15 minutes on SQL Outer Joins (62%) and AVL Rotations (58%) will yield +240 XP fastest.'
      : `Grounded Answer: "${trimmed}" links directly to Lexical Scoping in Python Closures Guide (Page 4). Remember each outer invocation allocates a fresh closure cell.`;
    const aiMsg: ChatMsg = {
      id: `a-${Date.now() + 1}`,
      sender: 'ai',
      text: replyText,
      source: 'Source: Python Closures Guide · Grounded Memory',
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setPrompt('');
  };

  return (
    <AppShell activeNav="ai-companion">
      <main className="flex-1 p-gutter-lg grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg min-w-0">
        {/* Conversation Workspace */}
        <section className="xl:col-span-8 rounded-lg bg-glass/85 border border-outline-variant flex flex-col justify-between overflow-hidden">
          <div className="p-4 border-b border-outline-variant bg-surface/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/companion_robot_pixel.jpg"
                alt="PRAGYA AI Robot Mentor"
                className="w-11 h-11 rounded-full border border-secondary/60 object-cover pragya-float"
              />
              <div>
                <h1 className="font-title text-title-lg text-text-primary">PRAGYA AI Mentor</h1>
                <p className="font-label text-label-sm text-secondary">
                  Online · Grounded in Python Kingdom &amp; Uploaded PDFs
                </p>
              </div>
            </div>
            <span className="rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
              Context: Python Kingdom
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 flex flex-col gap-5 overflow-y-auto max-h-[540px]">
            {messages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="flex items-start justify-end gap-3">
                  <div className="rounded-md bg-primary-container/80 border border-primary/40 p-4 max-w-xl">
                    <p className="font-body text-body-md text-on-primary-container">{msg.text}</p>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-3 max-w-2xl">
                  <img
                    src="/images/companion_robot_pixel.jpg"
                    alt="PRAGYA AI Avatar"
                    className="w-8 h-8 rounded-full border border-secondary/50 object-cover shrink-0"
                  />
                  <div
                    className={`rounded-md bg-surface border p-4 flex flex-col gap-3 ${
                      msg.source ? 'border-secondary/40' : 'border-outline-variant'
                    }`}
                  >
                    <p className="font-body text-body-md text-text-primary">{msg.text}</p>
                    {msg.source && (
                      <div className="flex items-center justify-between pt-2 border-t border-outline-variant gap-4">
                        <span className="font-label text-label-sm text-secondary">{msg.source}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Helpful"
                            onClick={() => setLikedIds((p) => ({ ...p, [msg.id]: 'up' }))}
                            className={likedIds[msg.id] === 'up' ? 'text-success' : 'text-text-secondary hover:text-success'}
                          >
                            <AppIcon name="thumb_up" size={18} />
                          </button>
                          <button
                            type="button"
                            aria-label="Not helpful"
                            onClick={() => setLikedIds((p) => ({ ...p, [msg.id]: 'down' }))}
                            className={likedIds[msg.id] === 'down' ? 'text-error' : 'text-text-secondary hover:text-error'}
                          >
                            <AppIcon name="thumb_down" size={18} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Composer */}
          <form
            className="p-4 border-t border-outline-variant bg-surface/80 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(prompt);
            }}
          >
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => sendPrompt('Generate 5-question quiz')}
                className="rounded-full bg-background border border-outline-variant px-3 py-1 font-label text-label-sm text-text-secondary hover:border-secondary hover:text-text-primary"
              >
                Generate 5-question quiz
              </button>
              <button
                type="button"
                onClick={() => sendPrompt('Show weak-topic insights')}
                className="rounded-full bg-background border border-outline-variant px-3 py-1 font-label text-label-sm text-text-secondary hover:border-secondary hover:text-text-primary"
              >
                Show weak-topic insights
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Attach PDF or PPT"
                className="h-11 w-11 shrink-0 rounded bg-background border border-outline text-text-secondary hover:border-secondary hover:text-secondary flex items-center justify-center"
              >
                <AppIcon name="attach_file" size={20} />
              </button>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask about a kingdom, upload a PDF, or request a hint..."
                className="flex-1 rounded bg-background border border-outline px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <button
                type="submit"
                className="h-11 rounded bg-primary px-5 font-label text-label-lg text-on-primary hover:brightness-110"
              >
                Send
              </button>
            </div>
          </form>
        </section>

        {/* Right: Grounded Sources & Weak-Topic Insights */}
        <aside className="xl:col-span-4 flex flex-col gap-4">
          <section className="rounded-md bg-surface border border-outline-variant p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-text-primary">Grounded Materials</h2>
            <p className="font-body text-body-md text-text-secondary">
              Upload PDFs or PPTs to ground answers with page citations.
            </p>
            <div className="rounded border border-dashed border-outline p-4 text-center flex flex-col items-center gap-2">
              <AppIcon name="upload_file" size={24} className="text-secondary" />
              <span className="font-label text-label-md text-text-primary">Drop PDF / PPTX here</span>
            </div>
          </section>

          <section className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-text-primary">Weak-Topic Insights</h2>
            <div className="rounded bg-surface border border-outline-variant p-3.5 flex items-center justify-between">
              <span className="font-label text-label-md text-text-primary">SQL Outer Joins</span>
              <span className="font-mono text-mono-sm text-warning">62%</span>
            </div>
            <div className="rounded bg-surface border border-outline-variant p-3.5 flex items-center justify-between">
              <span className="font-label text-label-md text-text-primary">AVL Tree Rotations</span>
              <span className="font-mono text-mono-sm text-warning">58%</span>
            </div>
          </section>
        </aside>
      </main>
    </AppShell>
  );
};
