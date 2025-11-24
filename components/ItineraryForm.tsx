import React, { useState } from 'react';
import { TripFormData, TravelStyle } from '../types';
import { Calendar, Wallet, MapPin, Heart, Users, ArrowRight, Check, UtensilsCrossed } from 'lucide-react';

interface Props {
  onSubmit: (data: TripFormData) => void;
  isLoading: boolean;
}

const AVAILABLE_INTERESTS = [
  'Food & Dining', 'Culture & History', 'Nature & Hiking', 
  'Shopping', 'Nightlife', 'Beaches', 'Adventure', 
  'Photography', 'Relaxation', 'Art & Museums'
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const ItineraryForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<TripFormData>({
    destination: '',
    month: 'May',
    duration: 3,
    budget: 2000,
    currency: 'USD',
    style: TravelStyle.Couple,
    interests: [],
    isHalal: false,
  });

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-100">
      <div className="bg-brand-600 p-6 text-white text-center">
        <h2 className="text-2xl font-serif font-bold">Plan Your Dream Trip</h2>
        <p className="text-brand-100 opacity-90 mt-2">AI-powered itineraries grounded in real data.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        
        {/* Destination & Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <MapPin size={16} className="text-brand-500" /> Destination
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Tokyo, Paris, Bali"
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white"
              value={formData.destination}
              onChange={e => setFormData({...formData, destination: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-brand-500" /> Month of Travel
            </label>
            <select
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              value={formData.month}
              onChange={e => setFormData({...formData, month: e.target.value})}
            >
              {MONTHS.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Duration, Budget, Currency */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-brand-500" /> Duration (Days)
            </label>
            <input
              type="number"
              min={1}
              max={14}
              required
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              value={formData.duration}
              onChange={e => setFormData({...formData, duration: parseInt(e.target.value) || 1})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Wallet size={16} className="text-brand-500" /> Total Budget
            </label>
            <input
              type="number"
              min={100}
              required
              placeholder="2000"
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              value={formData.budget}
              onChange={e => setFormData({...formData, budget: parseInt(e.target.value) || 0})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              Currency
            </label>
            <select
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              value={formData.currency}
              onChange={e => setFormData({...formData, currency: e.target.value})}
            >
              {['USD', 'EUR', 'GBP', 'AUD', 'MYR', 'SGD', 'JPY'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Halal Toggle */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => setFormData(p => ({...p, isHalal: !p.isHalal}))}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.isHalal ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Halal / Muslim Friendly</h3>
              <p className="text-xs text-slate-500">Removes alcohol & pork places, verifies Halal options.</p>
            </div>
          </div>
          <div className={`w-12 h-6 rounded-full relative transition-colors ${formData.isHalal ? 'bg-brand-600' : 'bg-slate-300'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.isHalal ? 'left-7' : 'left-1'}`}></div>
          </div>
        </div>

        {/* Style */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Users size={16} className="text-brand-500" /> Travel Style
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.values(TravelStyle).map(style => (
              <button
                key={style}
                type="button"
                onClick={() => setFormData({...formData, style})}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  formData.style === style
                    ? 'bg-brand-100 text-brand-800 border border-brand-300'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Heart size={16} className="text-brand-500" /> Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_INTERESTS.map(interest => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  formData.interests.includes(interest)
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.99]"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Generating Itinerary...
            </>
          ) : (
            <>
              Generate Itinerary <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};