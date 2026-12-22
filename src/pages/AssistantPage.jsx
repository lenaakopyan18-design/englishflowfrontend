import { useEffect, useRef, useState } from 'react';
import { Copy, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { LoadingState } from '../components/ui/Feedback';
import './AssistantPage.css';

const SUGGESTED_PROMPTS = [
  'Explain Past Perfect vs Past Simple',
  'Check my sentence: I look forward to see you.',
  'Give me 3 natural expressions for meetings',
  'Difference between "make" and "do"',
];

function getDemoReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('past perfect')) {
    return (
      'Past Simple describes finished actions in order:\n' +
      '• "I arrived at 8, and the train left at 8:05."\n\n' +
      'Past Perfect shows an action happened earlier than another past moment:\n' +
      '• "When I arrived at 8, the train had already left."'
    );
  }
  if (lower.includes('look forward')) {
    return (
      'Great practice sentence! Here is a small fix:\n' +
      '✗ I look forward to see you.\n' +
      '✓ I look forward to seeing you.\n\n' +
      'Why: Here, "to" is a preposition, so it is followed by the -ing form (gerund).'
    );
  }
  if (lower.includes('meeting')) {
    return (
      'Three natural expressions for English meetings:\n' +
      '1. "Let’s circle back to that point in a moment."\n' +
      '2. "Could you clarify what you mean by…?"\n' +
      '3. "Just to recap our next steps…"'
    );
  }
  if (lower.includes('make') && lower.includes('do')) {
    return (
      'Quick rule for "make" vs "do":\n' +
      '• Use "make" when you create or produce something: make a decision, make a mistake, make coffee.\n' +
      '• Use "do" for actions, tasks, or work: do homework, do research, do a favor.'
    );
  }
  if (lower.includes('conditional') || lower.includes('if ')) {
    return (
      'Quick reminder for conditionals:\n' +
      '• 1st (real future): If it rains, we will stay home.\n' +
      '• 2nd (unreal present): If I had more time, I would travel.\n' +
      '• 3rd (unreal past): If she had left earlier, she would have caught the bus.'
    );
  }
  return (
    'Nice question! In this Front-End preview, responses are generated locally.\n\n' +
    'Tip: Try practicing one grammar lesson and five vocabulary cards today—consistent daily exposure builds fluency fast.'
  );
}

export function AssistantPage() {
  const { t, chatMessages, setChatMessages, notify } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  const messages = chatMessages ?? [{ id: 'm0', role: 'ai', text: t.assistant.welcomeMsg }];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isTyping]);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const updated = [...messages, userMsg];
    setChatMessages(updated);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg = {
        id: `a-${Date.now() + 1}`,
        role: 'ai',
        text: getDemoReply(trimmed),
      };
      setChatMessages([...updated, aiMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setChatMessages([{ id: 'm0', role: 'ai', text: t.assistant.welcomeMsg }]);
    setIsTyping(false);
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(t.common.copied, 'success');
    } catch {
      notify('Unable to copy text.', 'error');
    }
  };

  return (
    <div className="assistant-shell">
      <div className="page-header" style={{ marginBottom: '4px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h1 className="page-title">{t.assistant.title}</h1>
            <p className="page-subtitle">{t.assistant.subtitle}</p>
          </div>
          <Button variant="outline" size="sm" onClick={resetChat}>
            <RotateCcw size={14} />
            {t.assistant.clearChat}
          </Button>
        </div>
      </div>

      <div>
        <span className="badge badge-warning">
          <Sparkles size={13} />
          {t.assistant.demoNotice}
        </span>
      </div>

      <Card padding="none" className="assistant-chat-card">
        <div className="assistant-messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}
            >
              <div>{msg.text}</div>
              {msg.role === 'ai' && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
                  <button
                    type="button"
                    onClick={() => handleCopy(msg.text)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.72rem',
                      color: 'var(--text-muted)',
                    }}
                    aria-label={t.common.copy}
                  >
                    <Copy size={12} />
                    {t.common.copy}
                  </button>
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble chat-bubble-ai" style={{ padding: '4px 12px' }}>
              <LoadingState label={t.assistant.thinking} />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="assistant-prompts">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="topic-pill"
              disabled={isTyping}
              onClick={() => sendMessage(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form className="assistant-input-bar" onSubmit={handleSubmit}>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.placeholder}
            disabled={isTyping}
          />
          <Button type="submit" size="md" disabled={isTyping || !input.trim()}>
            <Send size={15} />
            <span>{t.assistant.send}</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}
