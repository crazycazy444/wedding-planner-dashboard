"use client";

import React, { useState } from 'react';
import { 
  Search, 
  UserPlus, 
  Mail, 
  MoreVertical, 
  Filter,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Utensils
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Guest {
  id: string;
  name: string;
  email: string;
  status: 'accepted' | 'declined' | 'pending';
  plusOne: boolean;
  dietary: string;
  table?: string;
}

const INITIAL_GUESTS: Guest[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', status: 'accepted', plusOne: true, dietary: 'None', table: '1' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', status: 'accepted', plusOne: false, dietary: 'Vegan', table: '1' },
  { id: '3', name: 'Robert Brown', email: 'robert@example.com', status: 'pending', plusOne: true, dietary: 'Nut Allergy' },
  { id: '4', name: 'Emily White', email: 'emily@example.com', status: 'declined', plusOne: false, dietary: 'None' },
  { id: '5', name: 'Michael Johnson', email: 'mike@example.com', status: 'accepted', plusOne: true, dietary: 'Gluten Free', table: '2' },
];

export function GuestList() {
  const [guests, setGuests] = useState<Guest[]>(INITIAL_GUESTS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuests = guests.filter(guest => 
    guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guest.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: guests.length,
    accepted: guests.filter(g => g.status === 'accepted').length,
    pending: guests.filter(g => g.status === 'pending').length,
    declined: guests.filter(g => g.status === 'declined').length,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Guests', value: stats.total, color: 'text-zinc-900', bg: 'bg-white' },
          { label: 'Accepted', value: stats.accepted, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Pending', value: stats.pending, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Declined', value: stats.declined, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className={cn("p-4 rounded-2xl border border-zinc-200 shadow-sm", stat.bg)}>
            <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
            <p className={cn("text-2xl font-bold mt-1", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Search guests..." 
              className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-zinc-500 hover:bg-zinc-50 rounded-lg border border-zinc-200 transition-colors">
              <Filter size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-semibold transition-colors">
              <UserPlus size={18} />
              Add Guest
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Guest Name</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Plus One</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Dietary</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Table</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-zinc-900">{guest.name}</p>
                      <p className="text-xs text-zinc-500">{guest.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium",
                      guest.status === 'accepted' ? "bg-emerald-100 text-emerald-700" :
                      guest.status === 'declined' ? "bg-red-100 text-red-700" :
                      "bg-amber-100 text-amber-700"
                    )}>
                      {guest.status === 'accepted' && <CheckCircle2 size={12} />}
                      {guest.status === 'declined' && <XCircle size={12} />}
                      {guest.status === 'pending' && <HelpCircle size={12} />}
                      {guest.status.charAt(0).toUpperCase() + guest.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-zinc-600">{guest.plusOne ? 'Yes' : 'No'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                      {guest.dietary !== 'None' && <Utensils size={14} className="text-pink-400" />}
                      {guest.dietary}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-zinc-900">{guest.table || '-'}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
