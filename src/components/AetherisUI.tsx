import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  History, 
  Settings, 
  Send, 
  Paperclip, 
  PlusCircle, 
  Sparkles, 
  UserCircle,
  Cpu,
  Activity,
  Zap
} from 'lucide-react';
import { chatWithAetheris, Message } from '../services/gemini';

export default function AetherisUI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: 'Greetings. The synchronization is complete. I am currently monitoring the celestial data streams. How shall we navigate the digital ether today?',
      timestamp: '11:24 PM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMessage: Message = {
      role: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    const responseText = await chatWithAetheris([...messages, userMessage]);
    
    const aiMessage: Message = {
      role: 'model',
      text: responseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setIsThinking(false);
    setMessages(prev => [...prev, aiMessage]);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-surface">
      {/* Background Cosmic Texture */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,#1d2026_0%,#10131a_100%)]">
        <div 
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay"
          style={{ backgroundImage: "url('https://picsum.photos/seed/nebula/1920/1080?blur=10')" }}
        />
      </div>

      {/* Top Navigation */}
      <header className="fixed top-0 w-full flex justify-between items-center px-6 py-4 z-50 bg-transparent">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <Cpu className="w-8 h-8 text-primary-container drop-shadow-[0_0_8px_rgba(0,229,255,0.5)] transition-transform group-hover:scale-110" />
            <div className="absolute -inset-1 bg-primary-container/20 blur-sm rounded-full animate-pulse" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-primary">AETHERIS</span>
        </div>

        <nav className="hidden md:flex gap-8 items-center">
          {['New Chat', 'Gallery', 'Profile'].map((item) => (
            <button 
              key={item}
              className={`font-display tracking-wider uppercase text-xs font-bold transition-colors hover:text-primary-container ${
                item === 'New Chat' ? 'text-primary-container' : 'text-slate-500'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex gap-4 items-center">
          <button className="text-slate-500 hover:text-primary-container transition-colors">
            <History className="w-5 h-5" />
          </button>
          <button className="text-slate-500 hover:text-primary-container transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center pt-24 pb-28 px-4 md:px-8">
        <div className="w-full max-w-4xl h-[calc(100vh-12rem)] flex flex-col glass-panel rounded-4xl relative overflow-hidden">
          {/* Neural Trace */}
          <div className="neural-trace absolute top-0 left-0" />

          {/* Message Feed */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-6 py-8 space-y-8 no-scrollbar scroll-smooth"
          >
            <div className="flex justify-center">
              <span className="bg-surface-high/40 text-primary/70 text-[10px] uppercase tracking-[0.2em] px-4 py-1 rounded-full border border-white/5 font-medium">
                Neural Link Established • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto'}`}
                >
                  <div className="flex items-center gap-2 mb-1 px-2">
                    <span className={`text-[10px] font-display uppercase tracking-widest font-bold ${msg.role === 'user' ? 'text-slate-400' : 'text-primary'}`}>
                      {msg.role === 'user' ? 'Protocol Commander' : 'Aetheris'}
                    </span>
                    {msg.role === 'model' && (
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse shadow-[0_0_8px_rgba(0,229,255,1)]" />
                    )}
                  </div>

                  <div className={`p-5 rounded-2xl border border-white/5 shadow-lg ${
                    msg.role === 'user' 
                      ? 'bg-primary-container/10 text-primary rounded-tr-none' 
                      : 'bg-surface-low text-on-surface rounded-tl-none'
                  }`}>
                    <p className="leading-relaxed text-[15px] whitespace-pre-wrap">{msg.text}</p>
                    
                    {/* Mock Image for specific AI message if needed */}
                    {idx === 2 && msg.role === 'model' && (
                      <div className="mt-4 rounded-xl overflow-hidden border border-white/10 group">
                        <img 
                          className="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                          src="https://picsum.photos/seed/neural/800/400"
                          alt="Neural mapping"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex gap-2 p-3 bg-surface-high/50">
                          <span className="bg-secondary-container/30 px-3 py-1 rounded-md text-[10px] text-secondary font-medium tracking-tight flex items-center gap-1">
                            <Activity className="w-3 h-3" /> Latency: 0.04ms
                          </span>
                          <span className="bg-secondary-container/30 px-3 py-1 rounded-md text-[10px] text-secondary font-medium tracking-tight flex items-center gap-1">
                            <Zap className="w-3 h-3" /> Status: Nominal
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {isThinking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-2 max-w-[85%] mr-auto"
                >
                  <div className="flex items-center gap-2 mb-1 px-2">
                    <span className="text-[10px] font-display text-primary uppercase tracking-widest font-bold">Aetheris</span>
                  </div>
                  <div className="flex gap-1.5 px-4 py-2 bg-surface-low/50 rounded-full border border-white/5 w-fit">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-1.5 h-1.5 rounded-full bg-primary-container" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-1.5 h-1.5 rounded-full bg-primary-container" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-1.5 h-1.5 rounded-full bg-primary-container" 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="p-6 bg-surface-low/40 backdrop-blur-md border-t border-white/5">
            <div className="relative group">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a neural command..."
                className="w-full bg-surface-highest/60 text-on-surface py-4 pl-6 pr-24 rounded-full border-none focus:ring-1 focus:ring-primary-container/50 placeholder:text-slate-500 transition-all text-sm outline-none"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleSend}
                  disabled={isThinking || !input.trim()}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-primary to-primary-container text-surface shadow-[0_0_15px_rgba(0,229,255,0.3)] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                >
                  <Send className="w-5 h-5 fill-current" />
                </button>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="flex gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
              {['Analyze Cluster Alpha', 'Decrypt Uplink 7', 'Reset Neural Core'].map((suggestion) => (
                <button 
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="whitespace-nowrap px-4 py-1.5 rounded-full bg-secondary-container/20 text-secondary text-[11px] font-medium border border-white/5 hover:bg-secondary-container/40 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-4 px-8 bg-surface/40 backdrop-blur-xl rounded-t-3xl border-t border-white/10 shadow-[0_-4px_20px_rgba(0,229,255,0.08)]">
        <button className="flex flex-col items-center justify-center text-primary-container drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]">
          <PlusCircle className="w-6 h-6" />
          <span className="text-[10px] font-medium tracking-widest mt-1">NEW</span>
        </button>
        <button className="flex flex-col items-center justify-center text-slate-500 hover:text-white transition-all">
          <Sparkles className="w-6 h-6" />
          <span className="text-[10px] font-medium tracking-widest mt-1">GALLERY</span>
        </button>
        <button className="flex flex-col items-center justify-center text-slate-500 hover:text-white transition-all">
          <UserCircle className="w-6 h-6" />
          <span className="text-[10px] font-medium tracking-widest mt-1">PROFILE</span>
        </button>
      </footer>
    </div>
  );
}
