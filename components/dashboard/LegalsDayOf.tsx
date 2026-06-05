"use client";

import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Info, 
  CheckSquare,
  AlertTriangle,
  Download,
  Share2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function LegalsDayOf() {
  return (
    <div className="space-y-12">
      {/* Day-Of Timeline */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-900 text-white rounded-lg">
              <Clock size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Day-Of Runsheet</h3>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-zinc-500 hover:bg-zinc-50 border border-zinc-200 rounded-lg">
              <Download size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-bold">
              <Share2 size={16} /> Share with Wedding Party
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { time: '08:00 AM', event: 'Hair & Makeup Start', location: 'Bridal Suite', notes: 'Artists arriving at 7:45 AM' },
            { time: '11:30 AM', event: 'Groomsmen Lunch', location: 'Hotel Bar', notes: 'Order pre-placed' },
            { time: '01:00 PM', event: 'Photographer Arrives', location: 'Bridal Suite', notes: 'Start with detail shots (rings, dress)' },
            { time: '03:30 PM', event: 'Ceremony Start', location: 'Grand Oak Lawn', notes: 'Processional begins promptly' },
            { time: '04:30 PM', event: 'Cocktail Hour', location: 'The Terrace', notes: 'Passed hors d\'oeuvres start' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 group">
              <div className="w-24 shrink-0 text-sm font-bold text-zinc-400 py-4">{item.time}</div>
              <div className="flex-1 bg-white border border-zinc-200 rounded-2xl p-4 shadow-sm group-hover:border-zinc-300 transition-colors">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-zinc-900">{item.event}</h4>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase">
                    <MapPin size={10} /> {item.location}
                  </div>
                </div>
                <p className="text-sm text-zinc-500 mt-1">{item.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Legal Checklist */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">Legal & Admin</h3>
          </div>
          
          <div className="bg-white border border-zinc-200 rounded-2xl divide-y divide-zinc-100">
            {[
              { task: 'Apply for Marriage License', status: 'Done', priority: 'High' },
              { task: 'Wedding Insurance Policy', status: 'In Review', priority: 'High' },
              { task: 'Name Change Paperwork', status: 'Pending', priority: 'Low' },
              { task: 'Final Vendor Payments', status: 'Pending', priority: 'Urgent' },
            ].map((item, i) => (
              <div key={i} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-5 h-5 rounded border flex items-center justify-center",
                    item.status === 'Done' ? "bg-emerald-500 border-emerald-500 text-white" : "border-zinc-300"
                  )}>
                    {item.status === 'Done' && <CheckSquare size={14} />}
                  </div>
                  <span className={cn("text-sm font-medium", item.status === 'Done' ? "text-zinc-400 line-through" : "text-zinc-700")}>
                    {item.task}
                  </span>
                </div>
                <span className={cn(
                  "text-[10px] font-bold uppercase px-2 py-0.5 rounded-md",
                  item.priority === 'Urgent' ? "bg-red-100 text-red-700" :
                  item.priority === 'High' ? "bg-amber-100 text-amber-700" :
                  "bg-zinc-100 text-zinc-600"
                )}>
                  {item.priority}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Who Has What Matrix */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
              <AlertTriangle size={20} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">The "Who Has What" Matrix</h3>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 space-y-4">
            {[
              { item: 'Wedding Rings', person: 'Best Man (Mike)', icon: '💍' },
              { item: 'Marriage License', person: 'Maid of Honor (Jane)', icon: '📜' },
              { item: 'Vendor Tips (Envelopes)', person: 'Father of Bride', icon: '✉️' },
              { item: 'Emergency Kit', person: 'Planner (Sarah)', icon: '🆘' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-zinc-100 shadow-sm">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{item.item}</p>
                  <p className="text-sm font-bold text-zinc-900">{item.person}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
