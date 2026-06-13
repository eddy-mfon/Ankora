import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import {
  CloudRain, Brain, ArrowRight, CheckCircle2, Factory, MonitorPlay,
  Zap, Users, Globe, BarChart3, Leaf, Twitter, Linkedin, Github,
  Thermometer, Wind, TrendingUp, ShieldCheck, Droplets, Sun, Activity
} from 'lucide-react';

// Local images
import farmImg1 from '../assets/0d6c7a347198fcd057634a3dba8a8526.webp';
import farmImg2 from '../assets/250bd17a53269fe131c07204c09aeb21.jpg';
import farmImg3 from '../assets/44e73bed045680c5a01f1d652c450040.jpg';
import farmImg4 from '../assets/6754eff5566ed315e29648ec3cd46410.jpg';
import farmImg5 from '../assets/72fdec46dc858101f5e590873866532c.jpg';
import heroBackdrop from '../assets/85579350229e745ecfa95d75caae6c14.webp';

const LogoSVG = ({ className = "w-7 h-7" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20V10M18 20V4M6 20v-4" />
    <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeLinecap="round" strokeDasharray="2 4" />
  </svg>
);

/* ─── tiny reusable stat widget for the hero ─── */
const StatPill = ({ icon, label, value, accent = false }: { icon: React.ReactNode; label: string; value: string; accent?: boolean }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-md ${accent ? 'bg-harvest-lime/15 border-harvest-lime/30' : 'bg-white/8 border-white/15'}`}>
    <div className={`${accent ? 'text-harvest-lime' : 'text-white/60'}`}>{icon}</div>
    <div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</div>
      <div className={`text-sm font-bold ${accent ? 'text-harvest-lime' : 'text-white'}`}>{value}</div>
    </div>
  </div>
);

export default function Landing() {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0E1F12] flex flex-col relative overflow-x-hidden font-sans">

      {/* ── NAV ── */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
        <div className="flex items-center justify-between w-full max-w-7xl pointer-events-auto">
          <div className="bg-white/10 backdrop-blur-xl rounded-full px-5 py-3 shadow-lg flex items-center gap-3 border border-white/15">
            <div className="text-harvest-lime"><LogoSVG /></div>
            <span className="font-bold text-xl tracking-tight text-white pr-2">Ankora</span>
          </div>

          <nav className="bg-white/10 backdrop-blur-xl shadow-lg border border-white/15 rounded-full p-1.5 items-center hidden md:flex">
            <a href="#home" className="flex items-center gap-2 bg-harvest-lime text-[#0E1F12] px-6 py-2.5 rounded-full font-bold text-[15px] transition-colors">
              Home <span className="bg-[#0E1F12] text-white w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px]">4</span>
            </a>
            <a href="#platform" className="px-6 py-2.5 font-bold text-[15px] text-white/60 hover:text-white transition-colors">Platform</a>
            <a href="#intelligence" className="px-6 py-2.5 font-bold text-[15px] text-white/60 hover:text-white transition-colors">Intelligence</a>
            <a href="#about" className="px-6 py-2.5 font-bold text-[15px] text-white/60 hover:text-white transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/auth" className="hidden sm:block bg-white/10 backdrop-blur-xl rounded-full px-6 py-3 font-bold text-[15px] text-white shadow-lg border border-white/15 hover:bg-white/20 transition-all">Sign In</Link>
            <Button asChild className="rounded-full shadow-lg transition-all bg-harvest-lime text-harvest-dark hover:bg-harvest-lime/90 font-bold h-[48px] px-8">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="flex-1 relative z-10 flex flex-col items-center">

        {/* ════ HERO ════ */}
        <div id="home" className="w-full relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

          {/* Full-bleed background */}
          <div className="absolute inset-0 z-0">
            <img src={heroBackdrop} alt="" aria-hidden="true" loading="eager" className="w-full h-full object-cover scale-[1.06] transform-gpu" />
            <div className="absolute inset-0 bg-[#0E1F12]/65" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0E1F12]/30 via-transparent to-[#0E1F12]" />
          </div>

          {/* Ambient glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-harvest-lime/8 blur-[160px] pointer-events-none z-0" />

          {/* ── CENTER CONTENT ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative z-10 max-w-[980px] mx-auto text-center px-6 pt-36 pb-10 flex flex-col items-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 backdrop-blur-md border border-white/15 mb-8 shadow-sm">
              <Leaf className="w-4 h-4 text-harvest-lime" />
              <span className="text-[13px] font-bold text-white/80 tracking-wide uppercase">Precision OS for Modern Growers</span>
            </div>

            <h1 className="text-[3rem] md:text-[4.8rem] lg:text-[5.8rem] font-bold text-white mb-5 leading-[1.05] tracking-tight text-balance drop-shadow-2xl">
              Nurture Nature,{' '}
              <span className="text-harvest-lime">Powered by Intelligence.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 mb-10 leading-relaxed max-w-2xl mx-auto font-medium text-balance">
              Ankora connects hyper-local climate models, computer vision disease detection, and crop lifecycle algorithms into one premium unified operational hub.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
              <Button size="lg" asChild className="h-14 px-10 rounded-full shadow-lg bg-harvest-lime hover:bg-harvest-lime/90 text-harvest-dark text-base font-bold transition-all hover:-translate-y-0.5">
                <Link to="/auth">Start Cultivating <ArrowRight className="w-5 h-5 ml-2" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-10 rounded-full border border-white/20 bg-white/8 backdrop-blur-lg hover:bg-white/15 text-white font-semibold transition-all hover:-translate-y-0.5">
                <a href="#demo" className="flex items-center gap-2">
                  <MonitorPlay className="w-5 h-5" /> Watch Trailer
                </a>
              </Button>
            </div>

            {/* ── LIVE STATS STRIP ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-3 mb-10"
            >
              <StatPill icon={<Thermometer className="w-4 h-4" />} label="Temperature" value="24°C · Optimal" />
              <StatPill icon={<Droplets className="w-4 h-4" />} label="Soil Moisture" value="68%" accent />
              <StatPill icon={<Wind className="w-4 h-4" />} label="Wind Speed" value="12 km/h" />
              <StatPill icon={<Sun className="w-4 h-4" />} label="UV Index" value="Moderate" />
              <StatPill icon={<Activity className="w-4 h-4" />} label="Active Crops" value="14 zones" accent />
            </motion.div>

            {/* ── MINI DASHBOARD PREVIEW STRIP ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.9 }}
              className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
            >
              {/* Card A: Crop Health */}
              <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">Crop Health</span>
                  <span className="text-xs font-bold text-harvest-lime bg-harvest-lime/15 px-2.5 py-1 rounded-full">Live</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Heirloom Tomatoes', pct: 92, color: 'bg-harvest-lime' },
                    { name: 'Sweet Corn', pct: 78, color: 'bg-amber-400' },
                    { name: 'Basil Greenhouse', pct: 96, color: 'bg-harvest-lime' },
                  ].map(c => (
                    <div key={c.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/70 font-medium">{c.name}</span>
                        <span className="text-white font-bold">{c.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card B: AI Alert */}
              <div className="bg-harvest-lime/12 backdrop-blur-xl border border-harvest-lime/25 rounded-3xl p-5 text-left flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-harvest-lime/20 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-harvest-lime" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-white/40 uppercase tracking-widest">AI Insight</div>
                    <div className="text-sm font-bold text-white">Neural Diagnostics</div>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">Early signs of <span className="text-harvest-lime font-bold">powdery mildew</span> detected in Zone 7. Recommend fungicide application within 48h.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-harvest-lime">
                  <ShieldCheck className="w-4 h-4" /> Action recommended
                </div>
              </div>

              {/* Card C: Weekly Yield */}
              <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">Weekly Yield</span>
                  <TrendingUp className="w-4 h-4 text-harvest-lime" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">2,840 <span className="text-base font-medium text-white/40">kg</span></div>
                <div className="text-xs text-harvest-lime font-bold mb-4">↑ 14% vs last week</div>
                {/* Mini bar chart */}
                <div className="flex items-end gap-1.5 h-12">
                  {[40, 65, 55, 80, 70, 90, 85].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? '#D9F23B' : 'rgba(255,255,255,0.15)' }} />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-white/30 mt-1.5 font-medium">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span className="text-harvest-lime">Sat</span><span>Sun</span>
                </div>
              </div>
            </motion.div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 text-white/35 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-harvest-lime" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-harvest-lime" /> 14-day free trial</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-harvest-lime" /> Cancel anytime</span>
            </div>
          </motion.div>

          {/* ── FLOATING SIDE CARDS ── */}
          <motion.div
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
            className="absolute left-[2%] top-[28%] bg-white/10 backdrop-blur-xl p-5 rounded-[2rem] shadow-lg border border-white/15 hidden lg:block rotate-[-4deg] z-20 pointer-events-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-harvest-lime/20 rounded-2xl flex items-center justify-center text-harvest-lime">
                <CloudRain className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white/40 uppercase tracking-wide">Micro-climate</div>
                <div className="text-lg font-bold text-white flex items-center gap-1.5">Zone 4 <span className="text-[10px] bg-harvest-lime/30 text-[#0E1F12] px-2 py-0.5 rounded-full font-bold">Optimal</span></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 1 }}
            className="absolute right-[2%] top-[30%] bg-white/10 backdrop-blur-xl p-6 rounded-[2rem] shadow-lg border border-white/15 hidden lg:block rotate-[3deg] z-20 min-w-[260px] pointer-events-none"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-[11px] font-bold text-white/40 uppercase tracking-wide">Hydration Level</div>
              <div className="text-sm font-bold text-harvest-lime">85%</div>
            </div>
            <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-gradient-to-r from-harvest-lime to-harvest-sage rounded-full w-[85%]"></div>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-white/70">
              <CheckCircle2 className="w-4 h-4 text-harvest-lime" /> Stable levels detected
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0, x: -20 }} animate={{ y: 0, opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 1 }}
            className="absolute left-[3%] bottom-[22%] bg-[#0E1F12]/80 backdrop-blur-xl p-4 rounded-3xl shadow-lg border border-white/10 hidden xl:block z-20 pointer-events-none"
          >
            <div className="flex items-center gap-4 pr-6">
              <img src={farmImg1} alt="Crop" className="w-14 h-14 rounded-2xl object-cover border border-white/10" />
              <div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-wide">Crop Monitoring</div>
                <div className="text-sm font-bold text-white flex items-center gap-2">No anomalies <CheckCircle2 className="w-4 h-4 text-harvest-lime" /></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.1, duration: 1 }}
            className="absolute right-[3%] bottom-[22%] bg-white/10 backdrop-blur-xl p-5 rounded-[2rem] shadow-lg border border-white/15 hidden xl:block z-20 pointer-events-none"
          >
            <div className="text-[11px] font-bold text-white/40 uppercase tracking-wide mb-3">AI Insight</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-harvest-lime/20 flex items-center justify-center">
                <Brain className="w-5 h-5 text-harvest-lime" />
              </div>
              <div className="text-sm font-bold text-white">Harvest in 8 days</div>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-harvest-lime rounded-full w-[73%]" />
            </div>
            <div className="text-[10px] text-white/30 font-bold mt-1.5">73% of growth cycle complete</div>
          </motion.div>

        </div>

        {/* ════ GLOBAL METRICS STRIP ════ */}
        <div className="w-full bg-[#0a1a0d] text-white py-20 relative overflow-hidden border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10 divide-x divide-white/8">
            <div><div className="text-5xl lg:text-6xl font-bold mb-3">42M</div><div className="text-sm font-bold text-white/40 uppercase tracking-widest">Acres Monitored</div></div>
            <div><div className="text-5xl lg:text-6xl font-bold mb-3">98%</div><div className="text-sm font-bold text-white/40 uppercase tracking-widest">Disease Accuracy</div></div>
            <div><div className="text-5xl lg:text-6xl font-bold mb-3 text-harvest-lime">12x</div><div className="text-sm font-bold text-harvest-lime/60 uppercase tracking-widest">ROI Average</div></div>
            <div><div className="text-5xl lg:text-6xl font-bold mb-3">35%</div><div className="text-sm font-bold text-white/40 uppercase tracking-widest">Water Saved</div></div>
          </div>
        </div>

        {/* ════ INTELLIGENCE FEATURES GRID ════ */}
        <div id="intelligence" className="w-full max-w-7xl mx-auto px-6 py-32">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <span className="text-harvest-lime font-bold tracking-widest uppercase text-sm mb-4 block">Core Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Farm Smarter, Not Harder</h2>
            <p className="text-xl text-white/55 font-medium leading-relaxed">Deploy an arsenal of precision tools designed to eliminate guesswork, reduce ecological footprint, and maximize dense output across your entire operation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}
              className="bg-white/6 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/8 text-white/60 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-harvest-lime/20 group-hover:text-harvest-lime group-hover:border-harvest-lime/30 transition-colors duration-300">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Neural Diagnostics</h3>
              <p className="text-white/50 font-medium leading-relaxed text-[17px]">Proactive early detection of blight, pests, and nutrient deficiencies using our advanced AI camera system and multi-spectral diagnostic engine.</p>
              <div className="mt-8 pt-6 border-t border-white/8 font-bold text-harvest-lime flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore Vision Model <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-harvest-lime/10 p-10 rounded-[2.5rem] border border-harvest-lime/20 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-harvest-lime/10 rounded-full blur-3xl group-hover:bg-harvest-lime/20 transition-colors" />
              <div className="w-16 h-16 rounded-2xl bg-harvest-lime/15 text-harvest-lime flex items-center justify-center mb-8 border border-harvest-lime/25">
                <CloudRain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">Hyper-Local Climates</h3>
              <p className="text-white/60 font-medium leading-relaxed text-[17px] relative z-10">Micro-climate tracking specific to your farm zones, powering predictive irrigation orchestration and dynamic crop shading autonomous alerts.</p>
              <div className="mt-8 pt-6 border-t border-white/10 font-bold text-harvest-lime flex items-center gap-2 group-hover:gap-4 transition-all relative z-10">
                View Live Radar <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/6 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/8 text-white/60 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-harvest-lime/20 group-hover:text-harvest-lime group-hover:border-harvest-lime/30 transition-colors duration-300">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Yield Orchestration</h3>
              <p className="text-white/50 font-medium leading-relaxed text-[17px]">Manage logistics, direct-to-buyer marketplace projections, and task timing logic from one cohesive business-grade operational dashboard.</p>
              <div className="mt-8 pt-6 border-t border-white/8 font-bold text-harvest-lime flex items-center gap-2 group-hover:gap-4 transition-all">
                Manage Operations <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ════ SEED-TO-SALE GALLERY ════ */}
        <div id="platform" className="w-full max-w-7xl mx-auto px-6 py-32 border-t border-white/8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <span className="text-harvest-lime font-bold tracking-widest uppercase text-sm mb-4 block">Platform Showcase</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">The Ankora Cultivation Journey</h2>
            <p className="text-xl text-white/55 font-medium leading-relaxed">From initial sowing to market distribution, track every micro-climate change and growth stage with precision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 bg-white/6 border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-white/20 transition-all group flex flex-col justify-between">
              <div className="p-8 md:p-10">
                <span className="text-harvest-lime font-bold tracking-wide uppercase text-xs">Stage 01: Sowing</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-4">Precision Seeding &amp; Soil Preparation</h3>
                <p className="text-white/55 font-medium leading-relaxed">Input your planting dates and location to initiate automatic watering plans and customized nutrient dosage cycles tailored to your crop strain.</p>
              </div>
              <div className="h-64 overflow-hidden">
                <img src={farmImg2} alt="Seeding and Soil" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>

            <div className="md:col-span-4 bg-white/6 border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-white/20 transition-all group flex flex-col justify-between">
              <div className="p-8">
                <span className="text-harvest-lime font-bold tracking-wide uppercase text-xs">Stage 02: Nurturing</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-4">Daily Cultivation Guidance</h3>
                <p className="text-white/55 text-sm font-medium leading-relaxed">Receive automated recommendations dynamically calibrated against zone weather patterns.</p>
              </div>
              <div className="h-56 overflow-hidden">
                <img src={farmImg3} alt="Cultivation Guidance" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>

            <div className="md:col-span-4 bg-white/6 border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-white/20 transition-all group flex flex-col justify-between">
              <div className="p-8">
                <span className="text-harvest-lime font-bold tracking-wide uppercase text-xs">Stage 03: Scanning</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-4">AI Disease Detection</h3>
                <p className="text-white/55 text-sm font-medium leading-relaxed">Use neural computer vision to scan leaf anomalies and detect blight or stress instantly.</p>
              </div>
              <div className="h-56 overflow-hidden">
                <img src={farmImg4} alt="Leaf Scanner" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>

            <div className="md:col-span-8 bg-white/6 border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-white/20 transition-all group flex flex-col justify-between">
              <div className="p-8 md:p-10">
                <span className="text-harvest-lime font-bold tracking-wide uppercase text-xs">Stage 04: Distribution</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-4">Harvest &amp; Marketplace Sale</h3>
                <p className="text-white/55 font-medium leading-relaxed">Connect directly with distributors and local buyers on our listing board to optimize pricing strategies and secure sales.</p>
              </div>
              <div className="h-64 overflow-hidden">
                <img src={farmImg5} alt="Marketplace Distribution" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </div>
        </div>

        {/* ════ ECOSYSTEM ════ */}
        <div id="about" className="w-full max-w-7xl mx-auto px-6 py-32 border-t border-white/8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight text-balance">The Ankora Ecosystem</h2>
            <p className="text-white/55 text-xl font-medium max-w-2xl mx-auto text-balance">
              Seamlessly connect hardware sensors, machinery, and market data into a unified brain.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <CloudRain className="w-8 h-8" />, title: 'Weather Nodes', desc: 'Hyper-local climate sensors feed real-time atmospheric data into our predictive engine.' },
              { icon: <Factory className="w-8 h-8" />, title: 'Fleet Integration', desc: 'Sync directly with autonomous tractors and drone fleets to coordinate spray and harvest.' },
              { icon: <Globe className="w-8 h-8" />, title: 'Market API', desc: 'Connect local commodity pricing to optimize harvest timing for maximum profitability.' },
            ].map(item => (
              <div key={item.title} className="bg-white/6 p-8 rounded-3xl border border-white/10 flex flex-col items-center text-center hover:border-harvest-lime/20 hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 bg-white/8 rounded-2xl flex items-center justify-center text-white/60 mb-6 border border-white/10">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/50 font-medium leading-relaxed text-[15px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ════ CTA BANNER ════ */}
        <div className="w-full relative py-32 flex justify-center border-y border-white/8">
          <div className="absolute inset-0 w-full h-full">
            <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80" alt="Tractor" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute inset-0 bg-[#0E1F12]/85 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F12] via-transparent to-[#0E1F12]/20" />
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white py-20">
            <h2 className="text-5xl font-bold mb-8 leading-tight">Elevate Your Farm to a Data-Driven Enterprise</h2>
            <p className="text-xl text-white/65 font-medium mb-12 max-w-2xl mx-auto">
              Stop guessing. Start knowing. Ankora brings enterprise-grade agility to agriculture, enabling profound control over yield quality and resource distribution.
            </p>
            <Button size="lg" className="h-16 px-12 rounded-2xl bg-harvest-lime text-[#0E1F12] text-lg font-bold hover:bg-harvest-lime/90 transition-colors shadow-lg">
              Request Pilot Program
            </Button>
          </div>
        </div>

        {/* ════ FOOTER ════ */}
        <footer className="w-full bg-[#080f0a] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row justify-between mb-24 gap-16 lg:gap-8">
              <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                {[
                  { title: 'Platform', links: ['OS Overview', 'Neural Engine', 'Hardware', 'Pricing'] },
                  { title: 'Solutions', links: ['Crop Pilots', 'Enterprise', 'Integrations', 'Marketplace'] },
                  { title: 'Resources', links: ['Blog', 'Case Studies', 'Documentation', 'Community'] },
                  { title: 'Company', links: ['About', 'Careers', 'Partners', 'Contact'] },
                ].map(col => (
                  <div key={col.title}>
                    <h4 className="font-bold text-white/40 text-[11px] tracking-widest mb-6 uppercase">{col.title}</h4>
                    <ul className="space-y-4 text-[14px] text-white/60 font-medium">
                      {col.links.map(l => <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="lg:w-64 flex flex-col items-start lg:items-end gap-4">
                <Button asChild className="w-full lg:w-auto h-12 px-8 rounded-full bg-harvest-lime text-[#0E1F12] font-bold hover:bg-harvest-lime/90 transition-colors shadow-sm">
                  <Link to="/auth">START FOR FREE</Link>
                </Button>
                <Button variant="outline" className="w-full lg:w-auto h-12 px-8 rounded-full bg-transparent border-white/15 text-white font-bold hover:bg-white/5 transition-colors">
                  BOOK A DEMO
                </Button>
                <div className="mt-8 flex flex-col gap-3 text-[11px] text-white/30 font-medium lg:items-end uppercase tracking-widest">
                  <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Security</a>
                </div>
                <div className="mt-4 flex gap-4">
                  <a href="#" className="w-9 h-9 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"><Twitter className="w-4 h-4" /></a>
                  <a href="#" className="w-9 h-9 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"><Linkedin className="w-4 h-4" /></a>
                  <a href="#" className="w-9 h-9 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"><Github className="w-4 h-4" /></a>
                </div>
                <div className="text-[10px] text-white/20 uppercase tracking-widest">© Ankora {new Date().getFullYear()}</div>
              </div>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center justify-start gap-4 md:gap-8 pt-12 border-t border-white/8 overflow-hidden">
              <div className="text-white/30"><LogoSVG className="w-16 h-16 md:w-32 md:h-32" /></div>
              <div className="text-[18vw] md:text-[220px] font-bold text-white/5 leading-none tracking-tighter -mb-4 md:-mb-10 lg:-mb-14 xl:-mb-16 select-none">
                Ankora
              </div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
