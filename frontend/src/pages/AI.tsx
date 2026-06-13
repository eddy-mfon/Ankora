import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { api } from '@/services/api';
import { Paperclip, Mic, Image as ImageIcon, Globe, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AI() {
  const [input, setInput] = useState('');
  const [isChatActive, setIsChatActive] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    if (!isChatActive) setIsChatActive(true);

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');

    try {
      const res = await api.ai.chat(userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: res.reply }]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="w-full h-full bg-harvest-bg flex flex-col relative overflow-hidden text-harvest-dark font-sans p-6 lg:p-10 hide-scrollbar">
      
      {/* Dynamic Background Orb */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-harvest-sage/20 via-[#D9F23B]/30 to-emerald-300/20 blur-[120px]" />
      </div>

      {!isChatActive ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 w-full max-w-4xl mx-auto mt-[-5%]"
        >
          
          {/* Main Orb Graphic representing the AI */}
          <div className="relative w-32 h-32 mb-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-harvest-sage via-[#D9F23B] to-emerald-400 shadow-[0_0_80px_rgba(217,242,59,0.5)] animate-pulse" />
            {/* Inner glow/texture overlay */}
            <div className="absolute inset-1 rounded-full bg-white/10 mix-blend-overlay backdrop-blur-sm" />
            <div className="absolute inset-0 rounded-full border border-white/30" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-harvest-dark mb-2 tracking-tight text-center">Good Evening, Ambrose.</h1>
          <p className="text-2xl md:text-3xl text-harvest-sage/80 mb-12 tracking-tight font-medium text-center">Can I help you with your crops today?</p>

          <div className="w-full max-w-3xl space-y-6">
            
            {/* Input Container */}
            <div className="w-full bg-white/80 backdrop-blur-xl border border-[#EAE8DF] rounded-[2.5rem] p-4 shadow-sm flex flex-col gap-4">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Ankora AI anything about your harvest..."
                className="w-full bg-transparent border-none text-harvest-dark placeholder:text-gray-400 px-3 py-2.5 focus:outline-none focus:ring-0 text-[15px] font-medium"
              />
              
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center justify-center text-harvest-dark/70 hover:text-harvest-dark transition-all border border-[#EAE8DF]">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button className="h-10 px-4 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center gap-2 text-harvest-dark/70 hover:text-harvest-dark transition-all text-xs font-bold border border-[#EAE8DF]">
                    <ImageIcon className="w-4 h-4 text-harvest-sage" /> Create image
                  </button>
                  <button className="h-10 px-4 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center gap-2 text-harvest-dark/70 hover:text-harvest-dark transition-all text-xs font-bold border border-[#EAE8DF]">
                    <Globe className="w-4 h-4 text-blue-500" /> Web search
                  </button>
                </div>
                <button className="w-10 h-10 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center justify-center text-harvest-dark/70 hover:text-harvest-dark transition-all border border-[#EAE8DF] ml-auto">
                  <Mic className="w-5 h-5 text-harvest-sage" />
                </button>
              </div>
            </div>

            {/* Suggestions Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div 
                onClick={() => { setInput('Explain how to detect and treat early tomato blight.'); }}
                className="bg-white border border-[#EAE8DF] rounded-[2rem] p-5 hover:border-harvest-sage hover:bg-white/90 transition-all cursor-pointer group shadow-sm"
              >
                <h3 className="text-harvest-dark font-bold mb-2 text-[15px] group-hover:text-harvest-sage">Crop Diagnostics</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-harvest-dark/70">Analyze leaf imagery to detect early signs of blight, nutrient deficiencies, or pests.</p>
              </div>
              <div 
                onClick={() => { setInput('What are the best methods to optimize sweet corn harvesting?'); }}
                className="bg-white border border-[#EAE8DF] rounded-[2rem] p-5 hover:border-harvest-sage hover:bg-white/90 transition-all cursor-pointer group shadow-sm"
              >
                <h3 className="text-harvest-dark font-bold mb-2 text-[15px] group-hover:text-harvest-sage">Yield Analytics</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-harvest-dark/70">Analytics empowers farm managers to make smarter data-driven harvesting decisions.</p>
              </div>
              <div 
                onClick={() => { setInput('Provide current local organic marketplace trends and price indicators.'); }}
                className="bg-white border border-[#EAE8DF] rounded-[2rem] p-5 hover:border-harvest-sage hover:bg-white/90 transition-all cursor-pointer group shadow-sm"
              >
                <h3 className="text-harvest-dark font-bold mb-2 text-[15px] group-hover:text-harvest-sage">Market Trends</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-harvest-dark/70">Market projections help businesses optimize pricing strategies based on regional supply.</p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        /* Active Chat View */
        <div className="flex-1 flex flex-col relative z-10 w-full max-w-4xl mx-auto h-full justify-between">
           
           {/* Top Title Bar */}
           <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#EAE8DF]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-harvest-sage to-[#D9F23B] flex items-center justify-center text-harvest-dark font-bold shadow-sm">
                <BrainCircuit className="w-5 h-5 text-harvest-dark" />
              </div>
              <div>
                <h2 className="font-bold text-base text-harvest-dark">Ankora Assistant</h2>
                <p className="text-[10px] text-harvest-sage font-bold uppercase tracking-wider">Active Consultation Session</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => { setMessages([]); setIsChatActive(false); }}
                className="ml-auto rounded-full bg-white border border-[#EAE8DF] text-xs font-semibold h-8"
              >
                Reset Chat
              </Button>
           </div>

           {/* Chat messages */}
           <div className="flex-1 overflow-y-auto space-y-6 pb-6 scroll-smooth pr-2 hidden-scrollbar">
             {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-[2rem] p-5 text-[15px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-harvest-sage text-white rounded-tr-none' 
                      : 'bg-white text-harvest-dark border border-[#EAE8DF] rounded-tl-none'
                  }`}>
                    <div className="font-bold text-[10px] uppercase tracking-wider mb-1 opacity-60">
                      {msg.role === 'user' ? 'Ambrose' : 'Ankora AI'}
                    </div>
                    <p className="font-medium">{msg.content}</p>
                  </div>
                </div>
             ))}
           </div>
           
           {/* Input bar */}
           <div className="pt-4 border-t border-[#EAE8DF]">
             <div className="w-full bg-white border border-[#EAE8DF] rounded-[2.5rem] p-2 shadow-sm flex items-center pr-4">
                <button className="w-11 h-11 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center justify-center text-harvest-dark/70 hover:text-harvest-dark border border-[#EAE8DF] shrink-0">
                  <Paperclip className="w-5 h-5" />
                </button>
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message or ask crop guidance..."
                  className="flex-1 bg-transparent border-none text-harvest-dark placeholder:text-gray-400 px-4 py-3 focus:outline-none focus:ring-0 text-[15px] font-medium"
                />
                <button className="w-10 h-10 rounded-full bg-harvest-bg hover:bg-black/5 flex items-center justify-center text-harvest-dark/70 hover:text-harvest-dark border border-[#EAE8DF]">
                  <Mic className="w-5 h-5 text-harvest-sage" />
                </button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}

