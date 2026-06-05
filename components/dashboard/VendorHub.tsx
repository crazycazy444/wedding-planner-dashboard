"use client";

import React from 'react';
import { 
  Building2, 
  Camera, 
  Music, 
  UtensilsCrossed, 
  Palette as PaletteIcon,
  Phone,
  Mail,
  FileText,
  ExternalLink,
  CheckCircle,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Vendor {
  id: string;
  name: string;
  category: 'Venue' | 'Media' | 'Catering' | 'Entertainment' | 'Creatives';
  contact: string;
  email: string;
  status: 'Booked' | 'In Progress' | 'Researching';
  contractUrl?: string;
  paymentDue?: string;
}

const INITIAL_VENDORS: Vendor[] = [
  { id: '1', name: 'Grand Oak Ballroom', category: 'Venue', contact: 'Sarah Miller', email: 'hello@grandoak.com', status: 'Booked', contractUrl: '#', paymentDue: 'Sept 1, 2025' },
  { id: '2', name: 'Lens & Light Studio', category: 'Media', contact: 'David Chen', email: 'david@lenslight.com', status: 'Booked', contractUrl: '#', paymentDue: 'Aug 15, 2025' },
  { id: '3', name: 'Artisan Catering Co.', category: 'Catering', contact: 'Maria Garcia', email: 'info@artisan.com', status: 'In Progress' },
  { id: '4', name: 'The Midnight Beats', category: 'Entertainment', contact: 'Alex Reed', email: 'alex@beats.com', status: 'Researching' },
  { id: '5', name: 'Floral Dreams', category: 'Creatives', contact: 'Elena Rose', email: 'elena@flowers.com', status: 'Booked', contractUrl: '#', paymentDue: 'Sept 5, 2025' },
];

const categoryIcons = {
  Venue: Building2,
  Media: Camera,
  Catering: UtensilsCrossed,
  Entertainment: Music,
  Creatives: PaletteIcon,
};

export function VendorHub() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INITIAL_VENDORS.map((vendor) => {
          const Icon = categoryIcons[vendor.category];
          return (
            <div key={vendor.id} className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "p-3 rounded-xl",
                  vendor.status === 'Booked' ? "bg-pink-50 text-pink-600" :
                  vendor.status === 'In Progress' ? "bg-amber-50 text-amber-600" :
                  "bg-zinc-100 text-zinc-500"
                )}>
                  <Icon size={24} />
                </div>
                <span className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                  vendor.status === 'Booked' ? "bg-emerald-100 text-emerald-700" :
                  vendor.status === 'In Progress' ? "bg-amber-100 text-amber-700" :
                  "bg-zinc-100 text-zinc-600"
                )}>
                  {vendor.status}
                </span>
              </div>

              <h4 className="text-lg font-bold text-zinc-900">{vendor.name}</h4>
              <p className="text-sm text-zinc-500 font-medium">{vendor.category}</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-zinc-600">
                  <Phone size={14} className="text-zinc-400" />
                  {vendor.contact}
                </div>
                <div className="flex items-center gap-3 text-sm text-zinc-600">
                  <Mail size={14} className="text-zinc-400" />
                  {vendor.email}
                </div>
                {vendor.paymentDue && (
                  <div className="flex items-center gap-3 text-sm text-amber-600 font-medium">
                    <Clock size={14} />
                    Next Payment: {vendor.paymentDue}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-zinc-100 flex gap-2">
                {vendor.contractUrl ? (
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-zinc-50 hover:bg-zinc-100 text-zinc-600 rounded-lg text-xs font-bold transition-colors">
                    <FileText size={14} />
                    View Contract
                  </button>
                ) : (
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-lg text-xs font-bold transition-colors">
                    Add Details
                  </button>
                )}
                <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-zinc-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">Document Vault</h3>
            <p className="text-zinc-400 max-w-md">Securely store all your vendor contracts, receipts, and floor plans in one centralized place.</p>
          </div>
          <button className="bg-white text-zinc-900 px-6 py-3 rounded-xl font-bold hover:bg-zinc-100 transition-colors flex items-center gap-2 w-fit">
            <FileText size={20} />
            Go to Vault
          </button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <FileText size={120} />
        </div>
      </div>
    </div>
  );
}
