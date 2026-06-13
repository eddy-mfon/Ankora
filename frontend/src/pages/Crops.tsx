import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Calendar, Leaf, Sprout } from 'lucide-react';

export default function Crops() {
  const { data: crops, isLoading } = useQuery({
    queryKey: ['crops'],
    queryFn: api.crops.getAll
  });

  if (isLoading) {
    return (
      <div className="p-6 lg:p-10 space-y-4 animate-pulse">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-40 bg-white rounded-3xl border border-[#EAE8DF]" />
        ))}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl text-harvest-dark font-bold tracking-tight">Crop Monitoring</h1>
          <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
            Active Cultivation Zones Across All Facilities
          </div>
        </div>
        <Button asChild className="rounded-full px-6 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-semibold h-11 gap-2 shadow-sm transition-all shrink-0">
          <Link to="/crops/new">
            <Plus className="w-4 h-4" /> Add Crop
          </Link>
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Crops', value: crops?.length ?? 0, color: 'bg-white' },
          { label: 'In Seedling', value: crops?.filter(c => c.stage === 'Seedling').length ?? 0, color: 'bg-white' },
          { label: 'Excellent Health', value: crops?.filter(c => c.healthStatus === 'Excellent').length ?? 0, color: 'bg-[#f0fce7]' },
          { label: 'Need Attention', value: crops?.filter(c => c.healthStatus === 'Needs Attention').length ?? 0, color: 'bg-orange-50' },
        ].map((stat) => (
          <Card key={stat.label} className={`${stat.color} rounded-3xl p-5 border border-[#EAE8DF] shadow-sm`}>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{stat.label}</div>
            <div className="text-3xl font-bold text-harvest-dark">{stat.value}</div>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {(!crops || crops.length === 0) && (
        <Card className="bg-white rounded-[2.5rem] p-16 text-center border border-[#EAE8DF] shadow-sm">
          <div className="w-16 h-16 bg-harvest-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sprout className="w-8 h-8 text-harvest-sage" />
          </div>
          <h3 className="text-xl font-bold text-harvest-dark mb-2">No Crops Yet</h3>
          <p className="text-gray-500 text-sm mb-6">Plant your first crop to start tracking your cultivation.</p>
          <Button asChild className="rounded-full px-8 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-semibold h-11 gap-2">
            <Link to="/crops/new"><Plus className="w-4 h-4" /> Plant First Crop</Link>
          </Button>
        </Card>
      )}

      {/* Crop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {crops?.map(crop => (
          <Link key={crop.id} to={`/crops/${crop.id}`} className="block group">
            <Card className="h-full bg-white rounded-[2rem] border border-[#EAE8DF] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col">

              {/* Card Header */}
              <div className="flex justify-between items-start mb-5">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-harvest-dark group-hover:text-harvest-sage transition-colors truncate">{crop.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5 uppercase tracking-wider font-semibold">{crop.stage}</p>
                </div>
                <Badge variant={
                  crop.healthStatus === 'Excellent' ? 'success' :
                  crop.healthStatus === 'Good' ? 'default' :
                  crop.healthStatus === 'Needs Attention' ? 'warning' : 'error'
                } className="ml-3 shadow-sm shrink-0">
                  {crop.healthStatus}
                </Badge>
              </div>

              {/* Info */}
              <div className="space-y-3 mb-5 bg-gray-50 p-4 rounded-2xl border border-gray-100 flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-harvest-sage">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold text-harvest-dark truncate">{crop.location}</span>
                  <span className="text-gray-400 text-xs ml-auto shrink-0">{crop.farmSize} {crop.farmSizeUnit}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-amber-500">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold text-harvest-dark">Day {crop.daysSincePlanting}</span>
                  <span className="text-harvest-sage text-xs font-bold ml-auto shrink-0">{Math.round(Math.min(100, (crop.daysSincePlanting / 60) * 100))}% Growth</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-harvest-sage to-harvest-lime rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(100, (crop.daysSincePlanting / 60) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> Planted
                </span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Harvest</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
