"use client";

import React from 'react';
import { 
  Palette, 
  Gift, 
  Shirt, 
  Plus, 
  ExternalLink,
  CheckCircle,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function DesignRegistry() {
  return (
    <div className="space-y-12">
      {/* Mood Board Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-pink-100 text-pink-600 rounded-lg">
              <Palette size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Visual Mood Board</h3>
          </div>
          <button className="text-sm font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1">
            <Plus size={16} /> Add Inspiration
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { color: 'bg-rose-50', label: 'Dusty Rose' },
            { color: 'bg-zinc-100', label: 'Ivory' },
            { color: 'bg-emerald-50', label: 'Sage Green' },
            { color: 'bg-amber-50', label: 'Champagne' },
          ].map((item, i) => (
            <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden border border-zinc-200">
              <div className={cn("w-full h-full", item.color)} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <Heart className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
              </div>
              <div className="absolute bottom-3 left-3">
                <p className="text-xs font-bold text-zinc-700 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md">{item.label}</p>
              </div>
            </div>
          ))}
          <div className="aspect-square rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-400 hover:border-pink-300 hover:text-pink-400 transition-all cursor-pointer">
            <Plus size={32} />
            <span className="text-xs font-bold mt-2 uppercase tracking-wider">Upload</span>
          </div>
        </div>
      </section>

      {/* Registry Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Gift size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Gift Registry</h3>
          </div>
          <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            <Plus size={16} /> Manage Stores
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'KitchenAid Artisan Mixer', store: 'Williams Sonoma', price: '$449', status: 'Purchased', buyer: 'Aunt Martha' },
            { name: 'Dyson V15 Detect', store: 'Amazon', price: '$749', status: 'Available' },
            { name: 'Honeymoon Fund', store: 'Direct', price: '$2,500', status: 'In Progress', progress: 65 },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-zinc-200 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
              <div className="w-16 h-16 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-300">
                <Gift size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-zinc-900">{item.name}</h4>
                  <span className="text-sm font-bold text-zinc-900">{item.price}</span>
                </div>
                <p className="text-xs text-zinc-500 font-medium">{item.store}</p>
                {item.progress !== undefined ? (
                  <div className="mt-2 w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${item.progress}%` }} />
                  </div>
                ) : (
                  <div className="mt-2 flex items-center gap-2">
                    <span className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded-md",
                      item.status === 'Purchased' ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-600"
                    )}>
                      {item.status}
                    </span>
                    {item.buyer && <span className="text-[10px] text-zinc-400 font-medium">by {item.buyer}</span>}
                  </div>
                )}
              </div>
              <button className="p-2 text-zinc-400 hover:text-zinc-600">
                <ExternalLink size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Attire Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Shirt size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Attire & Fit Tracker</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { role: 'Sarah (Bride)', task: 'Final Fitting', date: 'Aug 14', completed: false },
            { role: 'James (Groom)', task: 'Suit Pickup', date: 'Sept 10', completed: false },
            { role: 'Bridal Party', task: 'All Alterations Done', date: 'Aug 20', completed: true },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">{item.role}</p>
              <h4 className="font-bold text-zinc-900">{item.task}</h4>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-500">{item.date}</span>
                {item.completed ? (
                  <span className="text-emerald-500 flex items-center gap-1 text-sm font-bold">
                    <CheckCircle size={16} /> Done
                  </span>
                ) : (
                  <button className="text-xs font-bold px-3 py-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 rounded-lg transition-colors">
                    Mark Done
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
