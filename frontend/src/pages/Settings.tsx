import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { User, Settings as SettingsIcon, Thermometer, Brain, Bell, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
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
      } catch (e) {
        console.error('Error loading settings', e);
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem('ankoraSettings', JSON.stringify(settings));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      console.error('Error saving settings', e);
    }
  };

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">
      
      {/* Header Row */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl text-harvest-dark font-bold tracking-tight">System Settings</h1>
          <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
            Preferences & Configuration
          </div>
        </div>
        
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full text-xs font-bold shadow-sm animate-fade-in animate-pulse">
            <CheckCircle2 className="w-4 h-4" /> Preferences Saved successfully!
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
        
        {/* Farm Profile Bento Box */}
        <Card className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-harvest-sage/10 flex items-center justify-center text-harvest-sage">
                <User className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-harvest-dark">Farm Profile</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Farm Name</label>
                <Input 
                  value={settings.farmName}
                  onChange={(e) => setSettings({ ...settings, farmName: e.target.value })}
                  placeholder="Ankora Farm" 
                  className="h-11 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Grower / Owner Name</label>
                <Input 
                  value={settings.growerName}
                  onChange={(e) => setSettings({ ...settings, growerName: e.target.value })}
                  placeholder="Your Name" 
                  className="h-11 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Primary Location / Zone</label>
                <Input 
                  value={settings.location}
                  onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                  placeholder="Zone 4" 
                  className="h-11 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full"
                  required
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Cultivation Settings Bento Box */}
        <Card className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-harvest-sage/10 flex items-center justify-center text-harvest-sage">
                <Thermometer className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-harvest-dark">Measurement Metrics</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Temperature Unit</label>
                <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-xl border border-gray-200">
                  <button 
                    type="button"
                    onClick={() => setSettings({ ...settings, tempUnit: 'C' })}
                    className={`h-9 font-semibold text-sm rounded-lg transition-all ${settings.tempUnit === 'C' ? 'bg-white text-harvest-dark shadow-sm' : 'text-gray-500 hover:text-harvest-dark'}`}
                  >
                    Celsius (°C)
                  </button>
                  <button 
                    type="button"
                    onClick={() => setSettings({ ...settings, tempUnit: 'F' })}
                    className={`h-9 font-semibold text-sm rounded-lg transition-all ${settings.tempUnit === 'F' ? 'bg-white text-harvest-dark shadow-sm' : 'text-gray-500 hover:text-harvest-dark'}`}
                  >
                    Fahrenheit (°F)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Default Size Unit</label>
                <select 
                  value={settings.sizeUnit}
                  onChange={(e) => setSettings({ ...settings, sizeUnit: e.target.value })}
                  className="flex h-11 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-harvest-dark shadow-sm focus-visible:outline-none focus:ring-2 focus:ring-harvest-sage transition-all"
                >
                  <option value="sqm">Square Meters (sqm)</option>
                  <option value="acres">Acres</option>
                  <option value="hectares">Hectares</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* AI & Automation Bento Box */}
        <Card className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-harvest-sage/10 flex items-center justify-center text-harvest-sage">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-harvest-dark">AI Intelligence</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Preferred AI Model</label>
                <select 
                  value={settings.aiModel}
                  onChange={(e) => setSettings({ ...settings, aiModel: e.target.value })}
                  className="flex h-11 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-harvest-dark shadow-sm focus-visible:outline-none focus:ring-2 focus:ring-harvest-sage transition-all"
                >
                  <option value="gemini-3.5-flash">Gemini 3.5 Flash (Default)</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-sm text-harvest-dark">Auto-water Logic</h4>
                  <p className="text-[11px] text-gray-500 font-semibold leading-relaxed mt-0.5">Let AI calculate weather adjustments.</p>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.autoWatering}
                  onChange={(e) => setSettings({ ...settings, autoWatering: e.target.checked })}
                  className="w-5 h-5 accent-harvest-sage border-gray-300 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Notifications Bento Box */}
        <Card className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-harvest-sage/10 flex items-center justify-center text-harvest-sage">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-harvest-dark">Alert System</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-sm text-harvest-dark">Weather Alerts</h4>
                  <p className="text-[11px] text-gray-500 font-semibold leading-relaxed mt-0.5">Frost risk and storm warnings.</p>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.weatherAlerts}
                  onChange={(e) => setSettings({ ...settings, weatherAlerts: e.target.checked })}
                  className="w-5 h-5 accent-harvest-sage border-gray-300 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Action Button Row */}
        <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button 
            type="button" 
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="rounded-full px-6 bg-white border border-[#EAE8DF] hover:bg-gray-50 text-harvest-dark font-semibold h-11"
          >
            Cancel
          </Button>
          <Button 
            type="submit"
            className="rounded-full px-8 bg-harvest-dark text-white hover:bg-harvest-dark/95 font-semibold h-11 transition-all"
          >
            Save Configuration
          </Button>
        </div>

      </form>
    </div>
  );
}
