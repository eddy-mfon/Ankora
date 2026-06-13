import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';
import {
  Store, MapPin, Tag, Search, Plus, SlidersHorizontal,
  TrendingUp, Package, Users, ArrowRight, Star, Leaf, X
} from 'lucide-react';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Grains', 'Herbs', 'Seeds'];

/* ── Create Listing Modal ── */
function CreateListingModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-harvest-dark/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-harvest-bg rounded-[2.5rem] border border-[#EAE8DF] shadow-2xl p-8 w-full max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-harvest-dark">Create Listing</h2>
            <p className="text-sm text-gray-400 font-medium mt-0.5">List your produce for local buyers</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Crop Name', placeholder: 'e.g. Heirloom Tomatoes', type: 'text' },
            { label: 'Quantity (kg)', placeholder: 'e.g. 50', type: 'number' },
            { label: 'Price per kg ($)', placeholder: 'e.g. 2.40', type: 'number' },
            { label: 'Pickup Location', placeholder: 'e.g. North Gate, Farm B', type: 'text' },
          ].map(f => (
            <div key={f.label}>
              <label className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-1.5">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-harvest-dark focus:outline-none focus:ring-2 focus:ring-harvest-sage/30 focus:border-harvest-sage/50 transition-all font-medium"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-1.5">Description</label>
            <textarea
              placeholder="Describe your produce quality, freshness, variety..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-harvest-dark focus:outline-none focus:ring-2 focus:ring-harvest-sage/30 focus:border-harvest-sage/50 transition-all font-medium resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
          <Button variant="outline" onClick={onClose} className="flex-1 rounded-full h-11 border-[#EAE8DF] font-semibold text-harvest-dark">
            Cancel
          </Button>
          <Button onClick={onClose} className="flex-1 rounded-full h-11 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-bold shadow-sm">
            Publish Listing
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);

  const { data: listings, isLoading } = useQuery({
    queryKey: ['marketplace'],
    queryFn: api.marketplace.getAll,
  });

  const filtered = listings?.filter(l => {
    const matchSearch = l.cropName.toLowerCase().includes(search.toLowerCase()) ||
      l.sellerName.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  }) ?? [];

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
    <>
      {showModal && <CreateListingModal onClose={() => setShowModal(false)} />}

      <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-harvest-dark tracking-tight">Marketplace</h1>
            <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
              Connect With Local Buyers &amp; Sellers
            </div>
          </div>
          <Button
            onClick={() => setShowModal(true)}
            className="rounded-full px-6 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-bold h-11 gap-2 shadow-sm transition-all shrink-0"
          >
            <Plus className="w-4 h-4" /> Create Listing
          </Button>
        </div>

        {/* ── Stats Row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white rounded-3xl p-5 border border-[#EAE8DF] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-harvest-sage/10 rounded-2xl flex items-center justify-center text-harvest-sage">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Listings</div>
                <div className="text-2xl font-bold text-harvest-dark">{listings?.length ?? 0}</div>
              </div>
            </div>
          </Card>
          <Card className="bg-white rounded-3xl p-5 border border-[#EAE8DF] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sellers</div>
                <div className="text-2xl font-bold text-harvest-dark">24</div>
              </div>
            </div>
          </Card>
          <Card className="bg-[#f0fce7] rounded-3xl p-5 border border-[#d4efb8] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-harvest-sage/15 rounded-2xl flex items-center justify-center text-harvest-sage">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-harvest-sage font-bold uppercase tracking-wider">Avg. Price</div>
                <div className="text-2xl font-bold text-harvest-dark">
                  ${listings && listings.length > 0 ? Math.round(listings.reduce((a, l) => a + l.price, 0) / listings.length) : 0}
                </div>
              </div>
            </div>
          </Card>
          <Card className="bg-white rounded-3xl p-5 border border-[#EAE8DF] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-harvest-sage/10 rounded-2xl flex items-center justify-center text-harvest-sage">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Organic</div>
                <div className="text-2xl font-bold text-harvest-dark">18</div>
              </div>
            </div>
          </Card>
        </div>

        {/* ── Search + Filters ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search crops, sellers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full h-11 pl-11 pr-4 rounded-full border border-[#EAE8DF] bg-white text-sm text-harvest-dark focus:outline-none focus:ring-2 focus:ring-harvest-sage/20 focus:border-harvest-sage/40 font-medium transition-all"
            />
          </div>
          <button className="h-11 px-5 rounded-full border border-[#EAE8DF] bg-white text-sm font-semibold text-gray-500 flex items-center gap-2 hover:border-harvest-sage/30 hover:text-harvest-dark transition-all">
            <SlidersHorizontal className="w-4 h-4" /> Filter
          </button>
        </div>

        {/* ── Category Pills ── */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all border ${
                activeCategory === cat
                  ? 'bg-harvest-dark text-white border-harvest-dark shadow-sm'
                  : 'bg-white text-gray-500 border-[#EAE8DF] hover:border-harvest-sage/30 hover:text-harvest-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Listings Grid ── */}
        {filtered.length === 0 ? (
          <Card className="bg-white rounded-[2.5rem] p-16 text-center border border-[#EAE8DF] shadow-sm">
            <Store className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-harvest-dark mb-2">No listings found</h3>
            <p className="text-gray-400 text-sm mb-6">Try a different search or be the first to post.</p>
            <Button onClick={() => setShowModal(true)} className="rounded-full px-8 bg-harvest-dark text-white font-bold h-11 gap-2">
              <Plus className="w-4 h-4" /> Create First Listing
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((listing, idx) => (
              <Card
                key={listing.id}
                className="bg-white rounded-[2rem] border border-[#EAE8DF] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-0 overflow-hidden flex flex-col group"
              >
                {/* Card image band */}
                <div className="h-3 w-full" style={{ background: idx % 3 === 1 ? 'linear-gradient(90deg,#6B7B61,#D9F23B)' : idx % 3 === 2 ? 'linear-gradient(90deg,#D9F23B,#6B7B61)' : 'linear-gradient(90deg,#2F362A,#6B7B61)' }} />

                <div className="p-6 flex flex-col flex-1">
                  {/* Top row */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-harvest-dark group-hover:text-harvest-sage transition-colors truncate">
                        {listing.cropName}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className={`w-3 h-3 ${s <= 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
                        ))}
                        <span className="text-[11px] text-gray-400 font-semibold ml-1">4.0</span>
                      </div>
                    </div>
                    <div className="shrink-0 ml-4 bg-[#f0fce7] border border-[#d4efb8] rounded-2xl px-3 py-1.5 text-center">
                      <div className="text-harvest-dark font-bold text-lg leading-none">${listing.price}</div>
                      <div className="text-[10px] text-harvest-sage font-bold uppercase tracking-wide">per {listing.unit}</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2 mb-5 flex-1">
                    {listing.description}
                  </p>

                  {/* Info chips */}
                  <div className="bg-gray-50 rounded-2xl border border-gray-100 p-4 space-y-3 mb-5">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-harvest-sage shrink-0">
                        <Package className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-harvest-dark">
                        {listing.quantity} {listing.unit}
                      </span>
                      <Badge variant="success" className="ml-auto text-[10px] font-bold shadow-sm">In Stock</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-amber-500 shrink-0">
                        <Tag className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-harvest-dark truncate">{listing.sellerName}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-blue-400 shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium text-gray-500 truncate">{listing.pickupLocation}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 rounded-full h-10 border-[#EAE8DF] text-harvest-dark font-semibold text-sm hover:bg-gray-50 hover:border-harvest-sage/30"
                    >
                      Message
                    </Button>
                    <Button
                      className="flex-1 rounded-full h-10 bg-harvest-dark text-white hover:bg-harvest-dark/90 font-bold text-sm shadow-sm gap-1.5"
                    >
                      Contact Seller <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* ── Featured / CTA strip ── */}
        <div className="mt-10 bg-harvest-dark rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">Ready to sell?</div>
            <h3 className="text-2xl font-bold text-white mb-1">Reach 200+ local buyers</h3>
            <p className="text-white/50 text-sm font-medium">Post your harvest and connect with verified purchasers in your zone.</p>
          </div>
          <Button
            onClick={() => setShowModal(true)}
            className="shrink-0 rounded-full px-8 h-12 bg-harvest-lime text-harvest-dark font-bold hover:bg-harvest-lime/90 transition-all shadow-md gap-2"
          >
            <Plus className="w-4 h-4" /> List Your Produce
          </Button>
        </div>

      </div>
    </>
  );
}
