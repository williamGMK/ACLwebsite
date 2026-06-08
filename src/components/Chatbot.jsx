import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, ChevronDown } from 'lucide-react';

const FAQ = [
  {
    q: 'What products can you source?',
    a: 'We source a wide range of products from South Africa and China — electronics, machinery, surge arresters, transformers, drones, construction materials, clothing, household goods, and more. If you can describe it, we can find it! 🔍',
  },
  {
    q: 'How long does delivery take?',
    a: 'Delivery typically takes 7–21 business days depending on the product and shipping method. We give you an accurate timeline when we quote. We also send WhatsApp updates at every step. 📦',
  },
  {
    q: 'Is my payment secure?',
    a: 'Absolutely. ACL Logistique is SARS-registered and operates with full financial transparency. We provide receipts and transaction records for every payment. Your money is safe with us. 🔒',
  },
  {
    q: 'Which cities in DRC do you deliver to?',
    a: 'We currently deliver to Kinshasa, Lubumbashi, Kolwezi, Fungurume, Likasi and surrounding areas. We are expanding rapidly to more DRC cities. Contact us for your specific location. 📍',
  },
  {
    q: 'How do I place an order?',
    a: 'Simple! Just contact us via WhatsApp (+27 78 578 4261) or fill in the contact form on this page. Tell us what you need, your budget and timeline — we will do the rest! ✅',
  },
  {
    q: 'Do you handle bulk/business orders?',
    a: 'Yes! We specialize in B2B procurement for small and medium businesses. We negotiate competitive pricing, ensure quality control, and can manage regular recurring orders. 🏭',
  },
  {
    q: 'What are your fees?',
    a: 'Our fees vary depending on the product, quantity, and destination. We provide a full transparent quote with no hidden fees before you commit to anything. Contact us for a free quote! 💰',
  },
  {
    q: 'Are you a registered company?',
    a: 'Yes — ACL Logistique is officially registered with SARS (South African Revenue Service) and fully tax-compliant. We are a legitimate, professional procurement company based in Johannesburg. 🏛️',
  },
];

const SUGGESTIONS = [
  'How long does delivery take?',
  'What products can you source?',
  'How do I place an order?',
  'Is my payment secure?',
];

function Message({ msg }) {
  const isBot = msg.role === 'bot';
  return (
    <div className={`flex gap-2 ${isBot ? '' : 'flex-row-reverse'}`}>
      {isBot && (
        <div className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <Bot size={14} className="text-white" />
        </div>
      )}
      <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
        isBot
          ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-none'
          : 'bg-green-600 text-white rounded-tr-none'
      }`}>
        {msg.text}
      </div>
    </div>
  );
}

function findAnswer(input) {
  const lower = input.toLowerCase();
  for (const item of FAQ) {
    const keywords = item.q.toLowerCase().split(/\W+/).filter(w => w.length > 3);
    if (keywords.some(k => lower.includes(k))) return item.a;
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('bonjour'))
    return "Hello! 👋 Welcome to ACL Logistique. I'm here to answer your questions about our cross-border procurement services. What can I help you with?";
  if (lower.includes('merci') || lower.includes('thank'))
    return "You're welcome! 😊 Feel free to ask anything else or contact our team directly on WhatsApp at +27 78 578 4261.";
  if (lower.includes('price') || lower.includes('cost') || lower.includes('prix'))
    return "Our pricing depends on the product, quantity and destination. We provide transparent quotes with no hidden fees. Contact us for a free quote! 💬";
  return "I'm not sure about that specific question. For detailed assistance, please contact our team directly on WhatsApp at +27 78 578 4261 or fill in the contact form. We respond quickly! 🚀";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! 👋 I'm the ACL assistant. Ask me anything about our services, delivery, or how to place an order!" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages(m => [...m, { role: 'bot', text: findAnswer(text) }]);
      setTyping(false);
    }, 800 + Math.random() * 400);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gray-900 dark:bg-gray-700 hover:bg-green-700 dark:hover:bg-green-700 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        title="Chat with us"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat window */}
      <div className={`fixed bottom-24 right-6 z-50 w-80 sm:w-96 transition-all duration-300 ${
        open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col overflow-hidden" style={{ maxHeight: '70vh' }}>
          {/* Header */}
          <div className="bg-gray-900 dark:bg-gray-950 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">ACL Assistant</div>
                <div className="flex items-center gap-1.5 text-green-400 text-xs">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  Online
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors p-1">
              <ChevronDown size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: 200 }}>
            {messages.map((m, i) => <Message key={i} msg={m} />)}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                  {[0,1,2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 px-2.5 py-1.5 rounded-full font-medium hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors text-left">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-100 dark:border-gray-700 p-3 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a question..."
              className="flex-1 text-sm px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-xl focus:outline-none focus:border-green-500 placeholder-gray-400"
            />
            <button onClick={() => send(input)}
              disabled={!input.trim()}
              className="w-9 h-9 bg-green-600 hover:bg-green-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
