import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ChevronLeft } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center font-sans text-white relative overflow-hidden">
      
      {/* Background Image and Overlays */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80" 
          alt="Aesthetic Field" 
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-[#0E1F12]/80 backdrop-blur-sm mix-blend-multiply" />
        
        {/* Lime/Green Effects */}
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-[#A4D96C]/30 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] bg-[#88B856]/30 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      {/* Back Button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-20 flex items-center gap-1 text-sm font-medium text-white/70 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </Link>

      {/* Auth Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[400px] px-6 relative z-10 flex flex-col items-center"
      >
        {/* Logo */}
        <div className="mb-8 p-3 bg-white/5 border border-white/10 rounded-2xl shadow-xl backdrop-blur-md">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
              <path d="M12 20V10M18 20V4M6 20v-4" />
              <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round" strokeDasharray="2 4" />
           </svg>
        </div>

        {/* Headings */}
        <h1 className="text-3xl font-medium text-white mb-2 tracking-tight text-center">Welcome back to Ankora</h1>
        <p className="text-sm text-white/50 mb-10 text-center font-medium">
          First time here? <Link to="#" className="text-white hover:underline underline-offset-4 font-semibold">Sign up for free</Link>
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="w-full space-y-4">
          
          <div className="space-y-4">
            <Input 
              type="email" 
              placeholder="Your email" 
              defaultValue="farmer@ankora.ag" 
              required 
              className="w-full bg-[#1A2E20]/50 border-[#88B856]/20 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-1 focus-visible:ring-[#A4D96C] focus-visible:border-[#A4D96C] px-4 text-sm font-medium backdrop-blur-md" 
            />
            
            <Input 
              type="password" 
              placeholder="••••••••" 
              defaultValue="password" 
              required 
              className="w-full bg-[#1A2E20]/50 border-[#88B856]/20 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-1 focus-visible:ring-[#A4D96C] focus-visible:border-[#A4D96C] px-4 text-sm font-medium font-mono backdrop-blur-md" 
            />
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 bg-[#A4D96C] text-[#0E1F12] hover:bg-[#B5EA7A] rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(164,217,108,0.2)] transition-all"
          >
            Sign in
          </Button>

          <div className="pt-2 text-center">
            <Link to="#" className="text-xs text-[#A4D96C]/80 hover:text-[#A4D96C] font-medium transition-colors">
              Sign in using magic link
            </Link>
          </div>

          <div className="flex items-center gap-3 py-4">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="text-[10px] uppercase text-white/40 font-bold tracking-widest">or</span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          <Button 
            type="button" 
            variant="outline"
            className="w-full h-12 bg-black/20 border-[#A4D96C]/20 text-white hover:bg-[#1A2E20] hover:border-[#A4D96C]/50 rounded-xl text-sm font-semibold transition-all backdrop-blur-md"
          >
            Single sign-on (SSO)
          </Button>
        </form>

        {/* Footer */}
        <p className="mt-10 text-[11px] leading-relaxed text-center text-white/40 max-w-[280px]">
          You acknowledge that you read, and agree, to our <br/>
          <Link to="#" className="underline hover:text-white/70 transition-colors">Terms of Service</Link> and our <Link to="#" className="underline hover:text-white/70 transition-colors">Privacy Policy</Link>.
        </p>
      </motion.div>
    </div>
  )
}

