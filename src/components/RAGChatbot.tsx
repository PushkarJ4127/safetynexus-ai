import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquareCode,
  Send,
  Sparkles,
  BookOpen,
  FileText,
  ShieldAlert,
  Bot,
  User,
  Loader2,
  CheckCircle2,
  Search
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const RAGChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: `### 🛡️ SafetyNexus RAG Intelligence Engine Online

Welcome to the Industrial Safety Knowledge Base. I am pre-loaded with:
- **OISD Guidelines** (OISD-105, OISD-116, OISD-137)
- **DGMS Regulations** & Metalliferous Mines Safety Circulars
- **The Factories Act 1948** (Sections 21, 37, 41B)
- **Historical Incident Archive** (Steel Plants, Refineries, Chemical Hubs)

Ask any safety query or click a suggested prompt below to begin retrieval.`,
      timestamp: '10:30 AM'
    }
  ]);

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const samplePrompts = [
    'Show incidents involving gas leaks during maintenance.',
    'What are the OISD-105 rules for hot work permits in refineries?',
    'What is the safety protocol when H2S concentration exceeds 20ppm?',
    'Factories Act Section 37 provisions for explosive dust & vapour.'
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/rag-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend })
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.response || 'No response returned from Safety AI.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('RAG Chatbot Error:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: '⚠️ Unable to reach SafetyNexus AI server. Please check your connection.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col h-[680px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <MessageSquareCode className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>INCIDENT PATTERN INTELLIGENCE (RAG CHATBOT)</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                GEMINI-3.6-FLASH
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Retrieval-Augmented Generation across historical incidents, OISD, DGMS & Factories Act regulations.
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span>OISD + DGMS + FACTORIES ACT READY</span>
        </div>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3">
        <span className="text-[10px] text-slate-400 uppercase font-semibold whitespace-nowrap">Suggested Queries:</span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="text-[11px] bg-slate-950 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 px-2.5 py-1 rounded-lg transition whitespace-nowrap cursor-pointer"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 my-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`p-2 rounded-xl border ${
                msg.sender === 'user'
                  ? 'bg-cyan-950 border-cyan-700 text-cyan-300'
                  : 'bg-slate-950 border-slate-800 text-cyan-400'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-lg ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none font-sans'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>
              <div
                className={`text-[9px] font-mono mt-2 text-right ${
                  msg.sender === 'user' ? 'text-cyan-200' : 'text-slate-500'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-2 text-cyan-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Searching OISD/DGMS vector index & generating response...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="border-t border-slate-800 pt-3 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask safety regulations, past incident patterns, or DGMS/OISD guidelines..."
          className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition shadow-lg cursor-pointer"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
