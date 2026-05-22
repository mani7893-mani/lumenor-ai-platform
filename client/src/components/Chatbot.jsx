import React from 'react'
import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { sendChatMessage } from '../api.js';

const quickQuestions = [
  'What solar plan is best for me?',
  'How much can I save?',
  'What is the installation process?',
  'How long does installation take?'
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi, I'm Lumenor AI. Ask me about SolarX, FlowX, FixX, savings, EPC workflows, or installation timelines." }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  async function ask(text = input) {
    if (!text.trim()) return;
    setMessages((current) => [...current, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    try {
      const data = await sendChatMessage(text, { brand: 'Lumenor' });
      setMessages((current) => [...current, { role: 'assistant', text: data.answer }]);
    } catch {
      setMessages((current) => [...current, { role: 'assistant', text: fallbackAnswer(text) }]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div className="ai-chat">
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div>
              <Bot size={20} />
              <span>
                <b>Lumenor AI</b>
                <small>Solar support assistant</small>
              </span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chatbot">
              <X size={18} />
            </button>
          </div>
          <div className="chat-body">
            {messages.map((message, index) => (
              <div key={index} className={`chat-msg ${message.role}`}>
                {message.text}
              </div>
            ))}
            {typing && (
              <div className="typing-bubble">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chat-quick">
            {quickQuestions.slice(0, 2).map((question) => (
              <button key={question} onClick={() => ask(question)}>
                {question}
              </button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              ask();
            }}
          >
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about solar..." />
            <button aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen((value) => !value)} aria-label="Open chatbot">
        <MessageCircle />
      </button>
    </div>
  );
}

function fallbackAnswer(text) {
  const lower = text.toLowerCase();
  if (lower.includes('save')) return 'Savings depend on your bill, tariff, roof size, and usage pattern. A 5 kW rooftop system can often offset a meaningful share of residential monthly usage.';
  if (lower.includes('install')) return 'A typical project moves through site survey, proposal, approvals, procurement, mounting, electrical work, inspection, and commissioning.';
  if (lower.includes('plan')) return 'SolarX can recommend a plan using bill, roof size, budget, and location, then connect you with a verified EPC.';
  return 'Lumenor connects SolarX customers, FlowX EPC teams, and FixX installers so solar projects move with more clarity.';
}
