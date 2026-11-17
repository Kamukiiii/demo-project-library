import React, { useState } from 'react';
import { Send, MapPin, Shield, Loader2 } from 'lucide-react';
import { getSafetyInsight, LocationInsight } from '../services/geminiService';

const SafetyAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<LocationInsight | null>(null);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setInsight(null);
    
    // Simulate getting current location for context (mock data for demo)
    const lat = 40.7128;
    const lng = -74.0060;

    const result = await getSafetyInsight(query, lat, lng);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="px-6 py-4">
      <div className="bg-white rounded-[2rem] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-blue-100">
        <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600">
                <Shield size={24} />
            </div>
            <div>
                <h3 className="font-bold text-slate-800">Safety Assistant</h3>
                <p className="text-xs text-slate-400">Powered by Gemini AI</p>
            </div>
        </div>

        <div className="relative mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Is this area safe at night?"
            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-4 pr-12 text-sm text-slate-700 focus:ring-2 focus:ring-blue-200 outline-none transition-all placeholder:text-slate-400"
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <button 
            onClick={handleAsk}
            disabled={loading}
            className="absolute right-2 top-1.5 p-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl text-white shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>

        {insight && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-4 rounded-2xl border border-blue-100">
              <p className="text-sm text-slate-700 leading-relaxed">
                {insight.text}
              </p>
              
              {insight.mapLinks.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {insight.mapLinks.map((link, i) => (
                    <a 
                      key={i}
                      href={link.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 bg-white px-3 py-1.5 rounded-full shadow-sm hover:bg-blue-50 transition-colors"
                    >
                      <MapPin size={12} />
                      {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {!insight && !loading && (
             <div className="text-center py-2">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Try asking</p>
                <div className="flex gap-2 justify-center mt-2">
                    <button onClick={() => setQuery("Where is the nearest police station?")} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full transition-colors">Police Station?</button>
                    <button onClick={() => setQuery("Find quiet coffee shops nearby")} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full transition-colors">Safe Cafés?</button>
                </div>
             </div>
        )}
      </div>
    </div>
  );
};

export default SafetyAssistant;