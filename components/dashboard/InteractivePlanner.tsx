"use client";

import React, { useState, useMemo } from 'react';
import { 
  Users, 
  DollarSign, 
  Sparkles,
  ArrowRight,
  Calculator
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function InteractivePlanner() {
  const [budget, setBudget] = useState(30000);
  const [guestCount, setGuestCount] = useState(120);

  const analysis = useMemo(() => {
    const costPerGuest = budget / guestCount;
    let tier = "Moderate";
    let advice = "Your budget allows for a lovely traditional wedding with standard catering and a nice venue.";
    
    if (costPerGuest > 500) {
      tier = "Luxury";
      advice = "You have a high budget per guest. Consider premium open bars, multi-course fine dining, and elaborate floral installations.";
    } else if (costPerGuest < 150) {
      tier = "Budget-Friendly";
      advice = "With this ratio, consider more casual venues, buffet-style dining, or a smaller bridal party to keep costs manageable.";
    }

    return { costPerGuest, tier, advice };
  }, [budget, guestCount]);

  return (
    <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-8 text-white shadow-xl overflow-hidden relative">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
            <Calculator size={20} />
          </div>
          <h3 className="text-xl font-bold">Interactive Planning Preview</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold uppercase tracking-wider opacity-80">Total Budget</label>
                <span className="text-xl font-bold">${budget.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="5000" 
                max="100000" 
                step="1000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold uppercase tracking-wider opacity-80">Guest Count</label>
                <span className="text-xl font-bold">{guestCount} Guests</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="300" 
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={18} className="text-yellow-300" />
                <span className="text-sm font-bold uppercase tracking-wider">Planning Analysis</span>
              </div>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold">${Math.round(analysis.costPerGuest)}</span>
                <span className="text-white/60 font-medium">per guest</span>
              </div>
              
              <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-4">
                {analysis.tier} Experience
              </div>
              
              <p className="text-sm leading-relaxed text-white/90">
                {analysis.advice}
              </p>
            </div>

            <button className="mt-8 w-full py-3 bg-white text-rose-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-50 transition-colors">
              Update Planning Priorities
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-10%] w-96 h-96 bg-rose-400/20 rounded-full blur-3xl" />
    </div>
  );
}
