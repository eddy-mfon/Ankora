import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { api } from '@/services/api';
import { Sprout, MapPin, Calendar, Scale, ChevronLeft } from 'lucide-react';

export default function AddCrop() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    plantingDate: new Date().toISOString().split('T')[0],
    location: '',
    farmSize: '',
    farmSizeUnit: 'Square Meters'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const planted = new Date(formData.plantingDate);
      const today = new Date();
      const diffTime = today.getTime() - planted.getTime();
      const days = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24))) + 1;
      const expected = new Date(planted.getTime() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      const res = await api.crops.create({
        name: formData.name,
        plantingDate: formData.plantingDate,
        location: formData.location,
        farmSize: Number(formData.farmSize) || 0,
        farmSizeUnit: formData.farmSizeUnit,
        stage: 'Seedling',
        daysSincePlanting: days,
        expectedHarvestDate: expected,
        healthStatus: 'Excellent'
      });
      navigate(`/crops/${res.id}`);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">
      
      {/* Back navigation */}
      <button 
        onClick={() => navigate('/crops')}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8C9087] hover:text-harvest-dark transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Crops
      </button>

      {/* Header section */}
      <div className="mb-8">
        <h1 className="text-4xl text-harvest-dark font-bold tracking-tight">Plant New Crop</h1>
        <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
          Cultivation Lifecycle Initialization
        </div>
      </div>

      <div className="max-w-3xl">
        <Card className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#EAE8DF]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              
              {/* Crop Name */}
              <div>
                <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Crop Name</label>
                <div className="relative">
                  <Sprout className="absolute left-4 top-3.5 w-5 h-5 text-harvest-sage" />
                  <Input 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Heirloom Tomatoes" 
                    className="pl-12 h-12 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full" 
                    required 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Planting Date */}
                <div>
                  <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Planting Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-harvest-sage pointer-events-none" />
                    <Input 
                      type="date" 
                      value={formData.plantingDate}
                      onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
                      className="pl-12 h-12 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full"
                      required 
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Location / Zone</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-harvest-sage" />
                    <Input 
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Greenhouse B or Field 4" 
                      className="pl-12 h-12 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Farm Size */}
                <div>
                  <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Cultivation Size</label>
                  <div className="relative">
                    <Scale className="absolute left-4 top-3.5 w-5 h-5 text-harvest-sage" />
                    <Input 
                      type="number" 
                      value={formData.farmSize}
                      onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                      placeholder="e.g. 150" 
                      className="pl-12 h-12 rounded-xl border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-harvest-sage w-full"
                      required 
                    />
                  </div>
                </div>

                {/* Unit */}
                <div>
                  <label className="block text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Size Unit</label>
                  <select 
                    value={formData.farmSizeUnit}
                    onChange={(e) => setFormData({ ...formData, farmSizeUnit: e.target.value })}
                    className="flex h-12 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-harvest-dark shadow-sm focus-visible:outline-none focus:ring-2 focus:ring-harvest-sage transition-all"
                  >
                    <option value="sqm">Square Meters (sqm)</option>
                    <option value="acres">Acres</option>
                    <option value="hectares">Hectares</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate('/crops')}
                className="rounded-full px-6 bg-white border border-[#EAE8DF] hover:bg-gray-50 text-harvest-dark font-semibold h-11"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={loading} 
                className="rounded-full px-8 bg-harvest-dark text-white hover:bg-harvest-dark/95 font-semibold h-11 transition-all"
              >
                {loading ? 'Planting...' : 'Initialize Crop'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
