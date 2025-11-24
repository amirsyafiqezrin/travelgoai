import React, { useState } from 'react';
import { TripItinerary, Activity, DailyMealPlan } from '../types';
import { 
  MapPin, Star, DollarSign, Clock, ExternalLink, Download, Leaf, 
  Info, Hotel as HotelIcon, ArrowLeft, Train, ChevronDown, ChevronUp, 
  Utensils, Coffee, Moon, Sun, ShieldCheck, CreditCard, Briefcase
} from 'lucide-react';

interface Props {
  itinerary: TripItinerary;
  onReset: () => void;
}

export const ItineraryDisplay: React.FC<Props> = ({ itinerary, onReset }) => {
  const [showFood, setShowFood] = useState<Record<number, boolean>>({});
  const [showAltStay, setShowAltStay] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const toggleFood = (day: number) => {
    setShowFood(prev => ({...prev, [day]: !prev[day]}));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
      
      {/* Header Actions - No Print */}
      <div className="flex justify-between items-center no-print">
        <button 
          onClick={onReset}
          className="flex items-center text-slate-600 hover:text-brand-600 font-medium transition-colors"
        >
          <ArrowLeft size={18} className="mr-1" /> New Trip
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors shadow-md"
        >
          <Download size={18} /> Save as PDF
        </button>
      </div>

      {/* Summary Hero */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-brand-500">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">
          Your Trip to <span className="text-brand-600">{itinerary.dailyPlan[0]?.activities[0]?.address.split(',').pop() || 'Destination'}</span>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed italic">
          "{itinerary.summary}"
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div className="bg-brand-50 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-brand-700 font-semibold mb-1">
              <Leaf size={18} /> Seasonal & Crowd Notes
            </div>
            <p className="text-sm text-slate-700">{itinerary.seasonalNotes}</p>
            <p className="text-sm text-slate-700 mt-1"><strong>Best Time:</strong> {itinerary.overview.bestTimeToVisit}</p>
          </div>
          <div className="bg-brand-50 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-brand-700 font-semibold mb-1">
              <DollarSign size={18} /> Budget Estimate
            </div>
            <p className="text-sm text-slate-700 font-bold text-lg">{itinerary.overview.estimatedTripBudget}</p>
            <p className="text-xs text-slate-500 mt-1">Includes accommodation, food, & transport.</p>
          </div>
        </div>

        <div className="text-center text-xs mt-6">
          © {new Date().getFullYear()} TravelGo AI. Made by Amir Syafiq Ezrin.
        </div>
      </div>

      {/* Transport Guide */}
      <section className="bg-white rounded-xl shadow-md overflow-hidden page-break break-inside-avoid">
        <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex items-center gap-2">
          <Train className="text-indigo-600" size={20} />
          <h3 className="text-lg font-bold text-indigo-900">Transport Guide</h3>
        </div>
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800 mb-2">Getting Around</h4>
              <p className="text-sm text-slate-600 mb-3">{itinerary.overview.localTransportation.type}</p>
              
              <h4 className="font-semibold text-slate-800 mb-2">Recommended Card</h4>
              <div className="bg-slate-100 inline-block px-3 py-1 rounded-full text-sm font-bold text-slate-700">
                {itinerary.overview.localTransportation.cardName}
              </div>
              <p className="text-xs text-slate-500 mt-2">Est. Cost: {itinerary.overview.localTransportation.costEstimate}</p>
            </div>
            <div className="flex-1 bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="font-semibold text-slate-800 mb-2 text-sm">How to use & Tips:</h4>
              <ul className="space-y-1">
                {itinerary.overview.localTransportation.tips.map((t, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500 mt-1">•</span> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Recommendation */}
      <section className="bg-white rounded-xl shadow-md overflow-hidden break-inside-avoid">
        <div className="bg-slate-800 text-white p-4 flex items-center gap-2 justify-between">
           <div className="flex items-center gap-2">
            <HotelIcon size={20} /> <h3 className="font-semibold text-lg">Where to Stay</h3>
           </div>
        </div>
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h4 className="text-xl font-bold text-slate-900">{itinerary.accommodation.recommended.name}</h4>
              <p className="text-slate-500 flex items-center gap-1 mt-1 text-sm">
                <MapPin size={14} /> {itinerary.accommodation.recommended.address}
              </p>
            </div>
            <div className="flex gap-3">
              <div className="flex flex-col items-end">
                <span className="text-yellow-500 font-bold flex items-center gap-1">
                  {itinerary.accommodation.recommended.rating} <Star size={14} fill="currentColor" />
                </span>
                <span className="text-slate-400 text-sm">{itinerary.accommodation.recommended.priceLevel}</span>
              </div>
              <a 
                href={itinerary.accommodation.recommended.googleUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-brand-100 text-brand-700 rounded-lg hover:bg-brand-200 transition-colors"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          {/* Alternative Areas Toggle */}
          <div className="mt-6 pt-4 border-t border-slate-100">
            <button 
              onClick={() => setShowAltStay(!showAltStay)}
              className="text-brand-600 text-sm font-medium flex items-center gap-1 hover:underline"
            >
              {showAltStay ? 'Hide' : 'Show'} specific neighborhood recommendations
              {showAltStay ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {showAltStay && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                {itinerary.accommodation.alternativeAreas.map((area, i) => (
                  <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <h5 className="font-bold text-slate-800 text-sm">{area.areaName}</h5>
                    <p className="text-xs text-slate-600 mt-1">{area.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Daily Itinerary */}
      <div className="space-y-8">
        <h3 className="text-2xl font-serif font-bold text-slate-800 border-b border-slate-200 pb-2">Daily Itinerary</h3>
        {itinerary.dailyPlan.map((day, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden page-break">
            <div className="bg-brand-50 p-4 border-b border-brand-100 flex justify-between items-center">
              <h4 className="text-lg font-bold text-brand-800">Day {day.day}: {day.title}</h4>
              <span className="text-sm font-medium text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">
                Est. {day.dailyEstimatedCost}
              </span>
            </div>
            
            {/* Activities */}
            <div className="divide-y divide-slate-100">
              {day.activities.map((activity, actIndex) => (
                <ActivityItem key={actIndex} activity={activity} index={actIndex} />
              ))}
            </div>

            {/* Food Picks Toggle Section */}
            {day.meals && (
              <div className="bg-orange-50 p-4 border-t border-orange-100 break-inside-avoid">
                <button 
                   onClick={() => toggleFood(day.day)}
                   className="w-full flex justify-between items-center text-orange-800 font-semibold hover:text-orange-900"
                >
                  <span className="flex items-center gap-2">
                    <Utensils size={18} /> Food Picks for Day {day.day} (Proximate)
                  </span>
                  {showFood[day.day] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {/* Detailed Meal Plan */}
                {(showFood[day.day] || window.matchMedia('print').matches) && (
                  <div className={`mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in ${!showFood[day.day] ? 'print-only' : ''}`}>
                    {day.meals.breakfast && <MealCard title="Breakfast" icon={<Coffee size={16}/>} data={day.meals.breakfast} />}
                    {day.meals.lunch && <MealCard title="Lunch" icon={<Sun size={16}/>} data={day.meals.lunch} />}
                    {day.meals.dinner && <MealCard title="Dinner" icon={<Moon size={16}/>} data={day.meals.dinner} />}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Expanded Tips Section */}
      <section className="bg-slate-50 rounded-xl border border-slate-200 p-6 page-break break-inside-avoid">
        <h4 className="font-bold text-slate-700 mb-6 flex items-center gap-2 text-xl">
          <Info size={22} /> Essential Travel Tips
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TipCard icon={<Briefcase />} title="Visa & Entry" text={itinerary.tips.visa} />
          <TipCard icon={<CreditCard />} title="Currency & Money" text={itinerary.tips.currency} />
          <TipCard icon={<ShieldCheck />} title="Safety & Scams" text={itinerary.tips.safety} />
          <TipCard icon={<Leaf />} title="Etiquette" text={itinerary.tips.etiquette} />
          <TipCard icon={<Download />} title="Apps & SIM" text={itinerary.tips.simCards} />
          <TipCard icon={<Sun />} title="Packing" text={itinerary.tips.packing} />
        </div>
      </section>

      <div className="text-center text-slate-400 text-xs py-8">
        Generated by TravelGo AI • Prices and details may vary • Always check real-time availability
      </div>
    </div>
  );
};

const ActivityItem: React.FC<{ activity: Activity, index: number }> = ({ activity, index }) => (
  <div className="p-5 hover:bg-slate-50 transition-colors group">
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm shrink-0">
          {index + 1}
        </div>
        <div className="h-full w-0.5 bg-slate-100 my-1 group-last:hidden"></div>
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h5 className="font-bold text-slate-800 text-lg">{activity.place}</h5>
          <a 
            href={activity.googleUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-brand-600 transition-colors"
          >
            <ExternalLink size={16} />
          </a>
        </div>
        
        <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-1 mb-2">
          {activity.travelTime && (
             <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded">
               <Clock size={12} /> {activity.travelTime}
             </span>
          )}
          <span className="flex items-center gap-1">
            <Star size={12} className="text-yellow-400" fill="currentColor" /> {activity.rating}
          </span>
          <span>{activity.priceLevel}</span>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed">
          {activity.description}
        </p>
      </div>
    </div>
  </div>
);

const MealCard: React.FC<{ title: string, icon: React.ReactNode, data: any }> = ({ title, icon, data }) => (
  <div className="bg-white p-3 rounded-lg border border-orange-100 shadow-sm">
    <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm mb-2">
      {icon} {title}
    </div>
    <h5 className="font-bold text-slate-800 text-sm">{data.name}</h5>
    <p className="text-xs text-slate-500">{data.cuisine} • {data.rating}★ • {data.priceLevel}</p>
    <p className="text-xs text-slate-400 mt-1 truncate">{data.address}</p>
  </div>
);

const TipCard: React.FC<{ icon: React.ReactNode, title: string, text: string }> = ({ icon, title, text }) => (
  <div className="flex gap-3">
    <div className="text-brand-500 shrink-0 mt-1">{icon}</div>
    <div>
      <h5 className="font-bold text-slate-800 text-sm">{title}</h5>
      <p className="text-sm text-slate-600 mt-1">{text}</p>
    </div>
  </div>
);