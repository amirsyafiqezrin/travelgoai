import React, { useState } from 'react';
import { ItineraryForm } from './components/ItineraryForm';
import { ItineraryDisplay } from './components/ItineraryDisplay';
import { TripFormData, TripItinerary } from './types';
import { generateItinerary } from './services/geminiService';
import { Plane } from 'lucide-react';

const App: React.FC = () => {
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: TripFormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      const result = await generateItinerary(formData);
      setItinerary(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setItinerary(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-600">
            <Plane className="transform -rotate-45" size={28} strokeWidth={2.5} />
            <span className="font-serif font-bold text-xl tracking-tight text-slate-800">
              TravelGo<span className="text-brand-500">AI</span>
            </span>
          </div>
          <div className="text-sm text-slate-500 font-medium hidden sm:block">
            No Login • Real Data • Free to Use
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="max-w-2xl mx-auto mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm">
             <div className="flex">
               <div className="ml-3">
                 <p className="text-sm text-red-700 font-medium">
                   Error: {error}
                 </p>
               </div>
             </div>
          </div>
        )}

        {!itinerary ? (
          <div className="animate-fade-in-up">
            <div className="text-center mb-10 mt-4 no-print">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">
                Where to next?
              </h1>
              <p className="text-lg text-slate-600 max-w-xl mx-auto">
                Generate a complete, personalized travel itinerary in seconds using TravelGo AI and real-world mapping data.
              </p>
            </div>
            <ItineraryForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        ) : (
          <ItineraryDisplay itinerary={itinerary} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-12 no-print">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} TravelGo AI. Made by Amir Syafiq Ezrin.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
