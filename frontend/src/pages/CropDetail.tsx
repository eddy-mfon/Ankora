import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, Info, Activity, Camera, Calendar, Droplets, MapPin, Scale, Leaf } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function CropDetail() {
  const { id } = useParams<{id: string}>();

  const { data: crop, isLoading: cropLoading } = useQuery({
    queryKey: ['crops', id],
    queryFn: () => api.crops.getById(id!),
    enabled: !!id
  });

  const { data: journal, isLoading: journalLoading } = useQuery({
    queryKey: ['journal', id],
    queryFn: () => api.journal.getByCrop(id!),
    enabled: !!id
  });

  if (cropLoading || journalLoading || !crop) {
    return (
      <div className="p-6 lg:p-10 animate-pulse space-y-4">
        <div className="h-40 bg-white rounded-3xl border border-[#EAE8DF]" />
        <div className="h-64 bg-white rounded-3xl border border-[#EAE8DF]" />
      </div>
    );
  }

  const daysToHarvest = Math.max(0, Math.floor((parseISO(crop.expectedHarvestDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
  const growthPct = Math.min(100, Math.round((crop.daysSincePlanting / 60) * 100));

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">

      {/* Back navigation */}
      <Link
        to="/crops"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8C9087] hover:text-harvest-dark transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Crops
      </Link>

      {/* Hero Header */}
      <div className="mb-8 bg-white rounded-[2.5rem] p-8 border border-[#EAE8DF] shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-[#f0fce7] to-transparent rounded-bl-full pointer-events-none opacity-60" />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold text-harvest-dark tracking-tight mb-3">{crop.name}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="bg-white shadow-sm font-semibold border-[#EAE8DF]">
                  Stage: {crop.stage}
                </Badge>
                <Badge variant={crop.healthStatus === 'Excellent' ? 'success' : crop.healthStatus === 'Good' ? 'default' : 'warning'} className="shadow-sm font-semibold">
                  {crop.healthStatus}
                </Badge>
                <span className="text-sm font-medium text-gray-500">
                  Planted {format(parseISO(crop.plantingDate), 'PPP')}
                </span>
              </div>
            </div>
            <div className="flex gap-3 shrink-0">
              <Button variant="outline" className="rounded-full gap-2 bg-white border-[#EAE8DF] hover:bg-gray-50 font-semibold h-11" asChild>
                <Link to="/disease-detection">
                  <Camera className="w-4 h-4 text-harvest-sage" /> Scan Disease
                </Link>
              </Button>
              <Button className="rounded-full px-6 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-semibold h-11 gap-2 shadow-sm">
                <Activity className="w-4 h-4" /> New Log
              </Button>
            </div>
          </div>

          {/* Growth Progress */}
          <div className="mt-6 pt-6 border-t border-[#EAE8DF]">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-harvest-sage" /> Day {crop.daysSincePlanting}
              </span>
              <span className="text-xs font-bold text-harvest-sage">{growthPct}% to Harvest</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-harvest-sage to-harvest-lime rounded-full transition-all duration-700"
                style={{ width: `${growthPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Timeline + Journal */}
        <div className="md:col-span-2 space-y-6">
          {/* Timeline */}
          <Card className="bg-white rounded-[2.5rem] p-8 border border-[#EAE8DF] shadow-sm">
            <h3 className="text-xl font-bold text-harvest-dark mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-harvest-sage" /> Growth Timeline
            </h3>
            <div className="relative pl-8 space-y-8 py-2">
              <div className="absolute top-2 bottom-2 left-[13px] w-[2px] bg-gradient-to-b from-harvest-sage via-harvest-lime to-gray-200" />

              {/* Today */}
              <div className="relative group">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-harvest-sage ring-4 ring-harvest-sage/20 shadow-sm transition-transform group-hover:scale-110" />
                <h4 className="text-harvest-sage font-bold text-xs mb-1 uppercase tracking-wider">Today • Day {crop.daysSincePlanting}</h4>
                <p className="text-harvest-dark font-bold text-lg">Current Phase: <span className="font-normal text-gray-600">{crop.stage}</span></p>
                <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4 items-start shadow-sm">
                  <div className="bg-white p-2 text-blue-500 rounded-xl shadow-sm shrink-0">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-900 font-bold mb-1">Watering Recommended</p>
                    <p className="text-sm text-blue-700/80 leading-relaxed">Soil moisture is dropping below optimal levels according to zone sensors.</p>
                  </div>
                </div>
              </div>

              {/* Expected Harvest */}
              <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-white border-2 border-gray-300 shadow-sm" />
                <h4 className="text-gray-400 font-bold text-xs mb-1 uppercase tracking-wider">{format(parseISO(crop.expectedHarvestDate), 'PPP')}</h4>
                <p className="text-gray-600 font-semibold">Expected Harvest — {daysToHarvest} days remaining</p>
              </div>
            </div>
          </Card>

          {/* Journal */}
          <Card className="bg-white rounded-[2.5rem] p-8 border border-[#EAE8DF] shadow-sm">
            <h3 className="text-xl font-bold text-harvest-dark mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-harvest-sage" /> Journal Entries
            </h3>
            {journal && journal.length > 0 ? (
              <div className="space-y-4">
                {journal.map((entry) => (
                  <div key={entry.id} className="p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:border-harvest-sage/20 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-sm font-bold text-gray-500">{format(parseISO(entry.date), 'PPP')}</span>
                      <Badge variant="outline" className="text-xs font-semibold border-[#EAE8DF] bg-white">{entry.heightCm} cm</Badge>
                    </div>
                    <p className="text-harvest-dark/80 text-sm leading-relaxed">{entry.observation}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-400">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm font-medium">No journal entries yet</p>
              </div>
            )}
          </Card>
        </div>

        {/* Right: Details */}
        <div className="space-y-6">
          <Card className="bg-white rounded-[2.5rem] p-7 border border-[#EAE8DF] shadow-sm">
            <h3 className="text-lg font-bold text-harvest-dark mb-5 flex items-center gap-2 pb-4 border-b border-[#EAE8DF]">
              <Info className="w-5 h-5 text-harvest-sage" /> Crop Details
            </h3>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-gray-400 font-bold uppercase tracking-wider text-xs mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" /> Location
                </dt>
                <dd className="font-bold text-harvest-dark text-base">{crop.location}</dd>
              </div>
              <div>
                <dt className="text-gray-400 font-bold uppercase tracking-wider text-xs mb-1 flex items-center gap-1.5">
                  <Scale className="w-3 h-3" /> Area Size
                </dt>
                <dd className="font-bold text-harvest-dark text-base">{crop.farmSize} {crop.farmSizeUnit}</dd>
              </div>
              <div>
                <dt className="text-gray-400 font-bold uppercase tracking-wider text-xs mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Days to Harvest
                </dt>
                <dd className="font-bold text-harvest-sage text-base">{daysToHarvest} days remaining</dd>
              </div>
              <div>
                <dt className="text-gray-400 font-bold uppercase tracking-wider text-xs mb-1">Health Status</dt>
                <dd>
                  <Badge variant={crop.healthStatus === 'Excellent' ? 'success' : 'default'} className="font-semibold shadow-sm">
                    {crop.healthStatus}
                  </Badge>
                </dd>
              </div>
            </dl>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-harvest-dark rounded-[2.5rem] p-7 border-0 shadow-sm text-white">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/60 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-white/10 hover:bg-white/15 rounded-2xl text-sm font-semibold transition-colors flex items-center gap-3">
                <Camera className="w-4 h-4 text-harvest-lime" /> Scan for Disease
              </button>
              <button className="w-full text-left px-4 py-3 bg-white/10 hover:bg-white/15 rounded-2xl text-sm font-semibold transition-colors flex items-center gap-3">
                <Droplets className="w-4 h-4 text-blue-300" /> Log Watering
              </button>
              <button className="w-full text-left px-4 py-3 bg-white/10 hover:bg-white/15 rounded-2xl text-sm font-semibold transition-colors flex items-center gap-3">
                <Activity className="w-4 h-4 text-harvest-lime" /> Add Journal Entry
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
