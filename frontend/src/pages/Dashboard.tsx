import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CloudRain, Droplets, Leaf, Activity, Bell, AlertTriangle, CloudSun, Wind, ThermometerSun, Search, Sprout, TrendingUp, Calendar, Zap, DollarSign, Brain } from 'lucide-react';
import { api } from '@/services/api';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const soilData = [
  { time: 'Mon', val: 40, temp: 22 },
  { time: 'Tue', val: 38, temp: 24 },
  { time: 'Wed', val: 56, temp: 21 },
  { time: 'Thu', val: 65, temp: 19 },
  { time: 'Fri', val: 59, temp: 23 },
  { time: 'Sat', val: 48, temp: 25 },
  { time: 'Sun', val: 52, temp: 22 },
];

export default function Dashboard() {
  const [settings, setSettings] = useState({
    farmName: 'Ankora Farm',
    growerName: 'Ambrose Ondoma',
    location: 'Zone 4',
    sizeUnit: 'sqm',
    tempUnit: 'C',
    aiModel: 'gemini-3.5-flash',
    weatherAlerts: true,
    autoWatering: false
  });

  useEffect(() => {
    const stored = localStorage.getItem('ankoraSettings');
    if (stored) {
      try {
        setSettings(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const tempC = 24;
  const tempDisplay = settings.tempUnit === 'F' 
    ? `${Math.round(tempC * 9 / 5 + 32)}°F` 
    : `${tempC}°C`;

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">
      
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl text-harvest-dark font-bold tracking-tight">{settings.farmName} Overview</h1>
          <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
            Syncing • Real-time Data • Welcome, {settings.growerName}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="glass-panel px-5 py-3 flex items-center gap-4 rounded-full bg-white shadow-sm border border-[#EAE8DF]">
            <div className="w-10 h-10 rounded-full bg-harvest-sage/10 flex items-center justify-center text-harvest-sage">
              <Sprout className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Active Crops</p>
              <p className="text-lg font-bold text-harvest-dark">12 <span className="text-sm font-medium text-gray-500 ml-1">varieties</span></p>
            </div>
          </div>

          <div className="w-14 h-14 rounded-full bg-white text-harvest-dark flex items-center justify-center shadow-sm border border-[#EAE8DF] cursor-pointer hover:bg-gray-50 transition-colors">
            <Search className="w-5 h-5" />
          </div>
          <div className="w-14 h-14 rounded-full bg-harvest-dark text-white flex items-center justify-center shadow-lg cursor-pointer hover:bg-harvest-dark/90 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-3 right-3 w-3 h-3 bg-harvest-lime border-2 border-harvest-dark rounded-full"></span>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-min">
        
        {/* Weather Intelligence (Large) */}
        <div className="lg:col-span-8 bg-harvest-dark text-white rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[320px]">
          {/* Background Map Graphic or subtle pattern */}
          <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-harvest-sage/20 rounded-full blur-[80px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
          
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wide mb-4 backdrop-blur-md">
                <CloudRain className="w-3.5 h-3.5" /> High Precision Forecast
              </div>
              <h2 className="text-5xl font-bold tracking-tight mb-2">{tempDisplay}</h2>
              <p className="text-white/70 font-medium text-lg">Partly cloudy, 40% chance of rain later.</p>
            </div>
            <div className="text-right">
              <CloudSun className="w-20 h-20 text-harvest-lime opacity-90 drop-shadow-lg" />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 bg-white/10 backdrop-blur-md rounded-3xl p-4">
            <div className="flex flex-col gap-1 p-2">
              <Wind className="w-5 h-5 text-harvest-lime mb-1" />
              <span className="text-2xl font-bold">14<span className="text-sm text-white/50 font-medium tracking-normal ml-1">km/h</span></span>
              <span className="text-xs text-white/70 font-bold uppercase tracking-wide">Wind Speed</span>
            </div>
            <div className="flex flex-col gap-1 p-2">
              <Activity className="w-5 h-5 text-harvest-lime mb-1" />
              <span className="text-2xl font-bold">1012<span className="text-sm text-white/50 font-medium tracking-normal ml-1">hPa</span></span>
              <span className="text-xs text-white/70 font-bold uppercase tracking-wide">Pressure</span>
            </div>
            <div className="flex flex-col gap-1 p-2">
              <CloudSun className="w-5 h-5 text-harvest-lime mb-1" />
              <span className="text-2xl font-bold">8<span className="text-sm text-white/50 font-medium tracking-normal ml-1"></span></span>
              <span className="text-xs text-white/70 font-bold uppercase tracking-wide">UV Index</span>
            </div>
            <div className="flex flex-col gap-1 p-2">
              <ThermometerSun className="w-5 h-5 text-harvest-lime mb-1" />
              <span className="text-2xl font-bold">65<span className="text-sm text-white/50 font-medium tracking-normal ml-1">%</span></span>
              <span className="text-xs text-white/70 font-bold uppercase tracking-wide">Humidity</span>
            </div>
          </div>
        </div>

        {/* AI Action Alerts */}
        <div className="lg:col-span-4 bg-orange-50 border border-orange-100 rounded-[2.5rem] p-8 shadow-sm flex flex-col min-h-[320px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-harvest-dark flex items-center gap-2">
              <Brain className="w-6 h-6 text-orange-600" /> Action Required
            </h3>
            <span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-1 rounded-lg">2 new</span>
          </div>
          
          <div className="flex-1 space-y-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100 flex gap-4 transition-transform hover:-translate-y-1 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                <CloudRain className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-bold text-harvest-dark text-sm">Heavy Rain Expected</h4>
                <p className="text-xs text-gray-500 font-medium mt-1 leading-relaxed">Turn off Sector 4 irrigation to prevent waterlogging tomorrow.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100 flex gap-4 transition-transform hover:-translate-y-1 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <ThermometerSun className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-bold text-harvest-dark text-sm">Frost Warning</h4>
                <p className="text-xs text-gray-500 font-medium mt-1 leading-relaxed">Temperatures dropping below 2°C tonight. Deploy thermal blankets.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Soil Moisture Chart */}
        <div className="lg:col-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-harvest-dark">Soil Moisture</h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide mt-1">7 Day Trend</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Droplets className="w-5 h-5" />
            </div>
          </div>
          <div className="h-[180px] w-full -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={soilData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMoist" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 600 }} dy={10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#1f2937' }}
                />
                <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={3} fill="url(#colorMoist)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Prices Widget */}
        <div className="lg:col-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF]">
           <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-harvest-dark">Market Prices</h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide mt-1">Live Updates</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-lg">🍅</div>
                <div>
                  <div className="font-bold text-harvest-dark">Tomatoes</div>
                  <div className="text-xs text-gray-500 font-semibold">per kg</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-harvest-dark">$2.40</div>
                <div className="text-xs text-emerald-600 font-bold flex items-center justify-end gap-1"><TrendingUp className="w-3 h-3"/> 4.2%</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-lg">🌽</div>
                <div>
                  <div className="font-bold text-harvest-dark">Corn</div>
                  <div className="text-xs text-gray-500 font-semibold">per bushel</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-harvest-dark">$6.80</div>
                <div className="text-xs text-emerald-600 font-bold flex items-center justify-end gap-1"><TrendingUp className="w-3 h-3"/> 1.5%</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-lg">🥕</div>
                <div>
                  <div className="font-bold text-harvest-dark">Carrot</div>
                  <div className="text-xs text-gray-500 font-semibold">per kg</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-harvest-dark">$1.20</div>
                <div className="text-xs text-red-500 font-bold flex items-center justify-end gap-1"><AlertTriangle className="w-3 h-3"/> 0.8%</div>
              </div>
            </div>
          </div>
        </div>

        {/* NPK / Soil Health */}
        <div className="lg:col-span-4 bg-harvest-sage text-white rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold">Soil Health</h3>
              <p className="text-xs text-white/70 font-bold uppercase tracking-wide mt-1">Zone 04 Average</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Zap className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-6 flex-1 justify-center flex flex-col">
            {[
              { label: 'Nitrogen (N)', val: 68, total: 100 },
              { label: 'Phosphorus (P)', val: 42, total: 100 },
              { label: 'Potassium (K)', val: 85, total: 100 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-white/90">{item.label}</span>
                  <span>{item.val}<span className="text-white/50 ml-0.5">/{item.total}</span></span>
                </div>
                <div className="h-2.5 w-full bg-black/20 rounded-full overflow-hidden flex">
                  <div className="h-full bg-harvest-lime rounded-full" style={{ width: `${item.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
