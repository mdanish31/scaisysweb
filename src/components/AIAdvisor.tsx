import { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Loader2, RotateCcw, Zap } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SUGGESTED = [
  'How long does e-invoice implementation take?',
  'What ERP systems do you support?',
  'ZATCA Phase 2 compliance requirements?',
  'How does SME onboarding work?',
  'Can I become a channel partner?',
  'What countries do you support?',
];

const AI_KB: Record<string, string> = {
  default: "Hello! I'm the SCAISYS AI Advisor — your intelligent guide for e-invoice implementation.\n\nI can help you with:\n\n• **Implementation** timelines & process\n• **ERP integration** questions\n• **Compliance** requirements (ZATCA, FTA, PEPPOL)\n• **SME & Corporate** onboarding\n• **Partnership** opportunities\n\nWhat would you like to know?",
  implementation: "E-invoice implementation with SCAISYS typically takes:\n\n• **SMEs**: 4–8 weeks\n• **Mid-market**: 8–16 weeks\n• **Enterprise**: 16–24 weeks\n\nOur AI-augmented teams reduce timelines by up to **40%** compared to traditional approaches. Would you like to contact our team to get started?",
  erp: "SCAISYS supports all major ERP systems:\n\n• **SAP** (S/4HANA, ECC)\n• **Oracle** (ERP Cloud, NetSuite)\n• **Microsoft Dynamics** 365 F&O & Business Central\n• **Odoo** (all versions)\n• **Sage** X3, 300\n• **Custom ERP** via REST API connectors\n\nOur pre-built connectors dramatically reduce integration time. Which ERP are you using?",
  documents: "For UAE e-invoice compliance, you'll need:\n\n1. **Trade License** (valid copy)\n2. **VAT Registration Certificate**\n3. **ERP System Details** (version & vendor)\n4. **Chart of Accounts** mapping\n5. **Current invoice template** samples\n6. **IT Contact** for integration\n\nOur team handles all technical requirements. Ready to start?",
  sme: "SCAISYS SME onboarding is straightforward:\n\n1. **Register** on our portal as SME\n2. **Complete** a quick 15-min assessment\n3. **Choose** your plan (Basic / Pro / Enterprise)\n4. **Connect** your accounting software\n5. **Go live** within 4 weeks\n\nSME packages start from affordable monthly subscriptions with no large upfront cost.",
  partner: "Becoming a SCAISYS Channel Partner:\n\n1. **Register** as Channel Partner\n2. **Complete** partner onboarding\n3. **Receive** sales training & certification\n4. **Submit** leads via your dashboard\n5. **Earn** generous commissions on every deal\n\nBenefits include marketing support, technical training, and co-selling tools.",
  compliance: "SCAISYS ensures compliance with:\n\n• **UAE FTA** e-invoicing mandate\n• **ZATCA** Saudi Arabia Phase 1 & 2\n• **PEPPOL** European/global standard\n• **UBL 2.1** XML format\n• **GCC VAT** requirements\n\nOur platform **auto-updates** as regulations change — always compliant, zero manual effort.",
  cost: "SCAISYS pricing is designed to be flexible:\n\n• **SME Package**: Affordable monthly subscription\n• **Corporate**: Project-based pricing\n• **Enterprise**: Custom agreement\n\nOur AI approach reduces costs by **35% on average** vs. traditional implementation. Contact us for a tailored quote.",
  countries: "SCAISYS currently supports e-invoice implementation in:\n\n• **United Arab Emirates** (FTA mandate)\n• **Saudi Arabia** (ZATCA Phase 1 & 2)\n• **Qatar**, **Bahrain**, **Kuwait**, **Oman**\n• **Singapore** (InvoiceNow / PEPPOL)\n• **Egypt** (ETA e-invoice)\n\nWe're expanding to more markets — ask us about your country!",
};

function getAIResponse(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes('how long') || m.includes('timeline') || m.includes('duration') || m.includes('implement')) return AI_KB.implementation;
  if (m.includes('erp') || m.includes('sap') || m.includes('oracle') || m.includes('dynamics') || m.includes('system')) return AI_KB.erp;
  if (m.includes('document') || m.includes('require') || m.includes('uae') || m.includes('need')) return AI_KB.documents;
  if (m.includes('sme') || m.includes('small') || m.includes('medium')) return AI_KB.sme;
  if (m.includes('partner') || m.includes('channel') || m.includes('resell') || m.includes('commission')) return AI_KB.partner;
  if (m.includes('compli') || m.includes('zatca') || m.includes('fta') || m.includes('peppol') || m.includes('regulation')) return AI_KB.compliance;
  if (m.includes('cost') || m.includes('price') || m.includes('fee') || m.includes('expensive')) return AI_KB.cost;
  if (m.includes('country') || m.includes('countries') || m.includes('singapore') || m.includes('egypt') || m.includes('saudi') || m.includes('support')) return AI_KB.countries;
  if (m.includes('hello') || m.includes('hi') || m.includes('hey')) return "Hello! Welcome to SCAISYS. I'm your AI Advisor for e-invoice implementation.\n\nHow can I help you today?";
  return "Great question! For the most accurate advice for your specific situation:\n\n1. **Use the Contact form** on this page\n2. **WhatsApp us** at +971 55 655 3467\n3. **Book a consultation** with a SCAISYS expert\n\nOur team provides customized e-invoice implementation plans. Shall I help you get in touch?";
}

/* ── Animated AI Orb ── */
function AIOrb({ typing }: { typing: boolean }) {
  return (
    <div className="relative w-14 h-14 shrink-0">
      {/* Outer ring */}
      <div className={`absolute inset-0 rounded-full border-2 border-[#0ea5e9]/40 ${typing ? 'anim-spin' : ''}`} />
      {/* Middle ring */}
      <div className={`absolute inset-1 rounded-full border border-[#22d3ee]/30 ${typing ? 'anim-spin-r' : ''}`} />
      {/* Glow pulse */}
      <div className={`absolute inset-2 rounded-full ${typing ? 'anim-glow' : ''}`}
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.3) 0%, rgba(14,165,233,0.05) 70%)' }} />
      {/* Core */}
      <div className="absolute inset-3 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#22d3ee] flex items-center justify-center shadow-lg"
        style={{ boxShadow: '0 0 20px rgba(14,165,233,0.5)' }}>
        <Zap size={12} className="text-white" />
      </div>
    </div>
  );
}

export default function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: AI_KB.default, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content, timestamp: new Date() }]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 700 + Math.random() * 700));
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getAIResponse(content),
      timestamp: new Date(),
    }]);
    setTyping(false);
  };

  const reset = () => {
    setMessages([{ id: '1', role: 'assistant', content: AI_KB.default, timestamp: new Date() }]);
    setInput('');
  };

  const fmt = (c: string) => c
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\n/g, '<br/>');

  return (
    <section id="ai-advisor" className="relative py-24 bg-[#020810] overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[500px] h-[500px] rounded-full anim-orb"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[400px] h-[400px] rounded-full anim-orb"
          style={{ animationDelay: '-6s', background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          {/* Orb display */}
          <div className="flex justify-center mb-6">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 rounded-full border-2 border-[#0ea5e9]/30 anim-spin" />
              <div className="absolute inset-2 rounded-full border border-[#22d3ee]/25 anim-spin-r" />
              <div className="absolute inset-4 rounded-full anim-glow"
                style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.25) 0%, transparent 70%)' }} />
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#22d3ee] flex items-center justify-center"
                style={{ boxShadow: '0 0 30px rgba(14,165,233,0.5)' }}>
                <Zap size={18} className="text-white" />
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles size={12} />
            AI-Powered Advisor
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Talk to AI Advisor</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Get instant answers about e-invoice implementation, compliance, ERP integration, and more.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Suggested Questions */}
          <div className="lg:col-span-1 space-y-2">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">Quick Questions</p>
            {SUGGESTED.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={typing}
                className="w-full text-left p-3 rounded-xl glass-card hover:border-[#0ea5e9]/30 hover:bg-[#0ea5e9]/5 text-white/60 hover:text-white text-xs leading-snug transition-all duration-200 disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3 flex flex-col rounded-2xl overflow-hidden gradient-border"
            style={{ height: '560px', background: 'rgba(4,13,26,0.8)', backdropFilter: 'blur(20px)' }}>

            {/* Chat Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 bg-white/2">
              <div className="flex items-center gap-3">
                <AIOrb typing={typing} />
                <div>
                  <div className="text-white font-bold">SCAISYS AI Advisor</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white/40 text-xs">{typing ? 'Thinking...' : 'Online'}</span>
                  </div>
                </div>
              </div>
              <button onClick={reset} className="p-2 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-all" title="Reset">
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  {msg.role === 'assistant' ? (
                    <AIOrb typing={false} />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <User size={14} className="text-white/70" />
                    </div>
                  )}
                  <div className={`max-w-[78%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'assistant'
                          ? 'glass-card-blue text-white/85 rounded-tl-sm'
                          : 'bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] text-white rounded-tr-sm shadow-lg shadow-[#0ea5e9]/20'
                      }`}
                      dangerouslySetInnerHTML={{ __html: fmt(msg.content) }}
                    />
                    <span className="text-white/25 text-xs px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex gap-3">
                  <AIOrb typing={true} />
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm glass-card-blue">
                    <div className="flex gap-1 items-center h-4">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={e => { e.preventDefault(); sendMessage(input); }}
              className="flex gap-3 px-4 py-4 border-t border-white/8"
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about e-invoice implementation..."
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="w-10 h-10 flex items-center justify-center btn-glow-blue disabled:opacity-40 rounded-xl text-white transition-all shrink-0"
              >
                {typing ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-white/25 text-xs mt-6">
          AI responses are for guidance only. For complex requirements, consult our experts via the contact form.
        </p>
      </div>
    </section>
  );
}
