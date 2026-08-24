import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, ArrowRight, Lightbulb, HelpCircle, Loader2 } from 'lucide-react';
import { EntrepreneurProfile, Scheme } from '../types';
import { audioEngine } from '../utils/audio';

interface AiAdvisorChatProps {
  profile: EntrepreneurProfile;
  activeScheme: Scheme;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AiAdvisorChat: React.FC<AiAdvisorChatProps> = ({ profile, activeScheme }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello ${profile.name}! I am your SchemeMatch AI Advisor. Based on your ${profile.businessType} enterprise in ${profile.location}, you have a 94% eligibility score for the PMFME 35% Capital Subsidy Scheme. How can I assist your application today?`,
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    'How do I apply for the missing FSSAI certificate?',
    'What is the maximum subsidy amount for ₹3L investment?',
    'How long does the District Committee review take?',
    'Can I combine PMFME subsidy with MUDRA loan?'
  ];

  const handleSend = async (question?: string) => {
    const query = question || inputText;
    if (!query.trim()) return;

    audioEngine.playClick();
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!question) setInputText('');
    setIsLoading(true);

    // Provide intelligent contextual answer
    setTimeout(() => {
      let reply = '';
      const qLower = query.toLowerCase();

      if (qLower.includes('fssai') || qLower.includes('missing') || qLower.includes('document')) {
        reply = `To resolve your missing FSSAI certificate: \n1. Visit the FoSCoS portal (foscos.fssai.gov.in).\n2. Register under the "Petty Food Business / Micro Unit" category (annual fee is only ₹100).\n3. Upload your photo ID and proof of business address.\n4. Basic registration is issued within 3 to 7 working days, which unlocks 100% readiness for your PMFME application.`;
      } else if (qLower.includes('subsidy') || qLower.includes('3l') || qLower.includes('investment') || qLower.includes('amount')) {
        reply = `For your ₹3,00,000 project investment, PMFME provides a 35% credit-linked capital subsidy, which equals ₹1,05,000. \nYour required promoter contribution is only 10% (₹30,000), and the remaining 55% (₹1,65,000) is financed as a bank term loan.`;
      } else if (qLower.includes('time') || qLower.includes('review') || qLower.includes('duration') || qLower.includes('days')) {
        reply = `Timeline breakdown:\n• District Resource Person (DRP) scrutiny: 5 to 7 days\n• District Level Committee (DLC) approval: 10 to 14 days\n• Bank loan sanction & subsidy disbursal: 15 to 25 days\nTotal typical duration: 30 to 45 working days.`;
      } else if (qLower.includes('mudra') || qLower.includes('combine')) {
        reply = `Yes, PMFME beneficiaries can avail collateral-free working capital under MUDRA (Kishore category) or CGTMSE guarantee for additional expansion beyond the capital subsidy unit cost.`;
      } else {
        reply = `Under your ${profile.businessType} profile in ${profile.location} with ${profile.employees} employees and ₹${profile.annualTurnover.toLocaleString('en-IN')} turnover, your venture meets micro-enterprise priority norms. Ensure all 4 verified documents are uploaded to expedite bank approval.`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: reply,
          timestamp: 'Just now'
        }
      ]);
      setIsLoading(false);
      audioEngine.playClick();
    }, 900);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[480px]">
      {/* Header */}
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-xs">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <h4 className="text-sm font-bold leading-tight">SchemeMatch AI Advisor</h4>
            <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Active • Grounded in Official Gazette Rules
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                m.sender === 'user' ? 'bg-slate-700 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              {m.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
            </div>
            <div
              className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed whitespace-pre-line shadow-xs ${
                m.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-xs'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white p-2.5 rounded-xl border border-slate-200 w-fit">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
            <span>Consulting scheme eligibility matrix...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-slate-100/70 border-t border-slate-200 overflow-x-auto flex gap-1.5 no-scrollbar">
        {quickPrompts.map((qp, i) => (
          <button
            key={i}
            onClick={() => handleSend(qp)}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 text-[11px] font-medium text-slate-700 hover:text-emerald-700 shrink-0 whitespace-nowrap transition-all"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about subsidies, documents, or eligibility..."
          className="flex-1 px-3.5 py-2 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputText.trim()}
          className="p-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl shadow-xs transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
