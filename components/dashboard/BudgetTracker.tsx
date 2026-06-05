"use client";

import React, { useState } from 'react';
import { Plus, TrendingDown, TrendingUp, AlertCircle, DollarSign, PieChart as PieChartIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BudgetItem {
  id: string;
  category: string;
  estimated: number;
  actual: number;
}

const INITIAL_BUDGET: BudgetItem[] = [
  { id: '1', category: 'Venue & Catering', estimated: 15000, actual: 16200 },
  { id: '2', category: 'Photography', estimated: 3500, actual: 3500 },
  { id: '3', category: 'Attire', estimated: 2500, actual: 2100 },
  { id: '4', category: 'Flowers & Decor', estimated: 4000, actual: 0 },
  { id: '5', category: 'Entertainment', estimated: 2000, actual: 2200 },
  { id: '6', category: 'Planner', estimated: 3000, actual: 3000 },
];

export function BudgetTracker() {
  const [items, setItems] = useState<BudgetItem[]>(INITIAL_BUDGET);

  const totalEstimated = items.reduce((sum, item) => sum + item.estimated, 0);
  const totalActual = items.reduce((sum, item) => sum + item.actual, 0);
  const totalRemaining = totalEstimated - totalActual;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 text-zinc-500 mb-2">
            <DollarSign size={18} />
            <span className="text-sm font-medium">Total Estimated</span>
          </div>
          <p className="text-3xl font-bold text-zinc-900">${totalEstimated.toLocaleString()}</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 text-zinc-500 mb-2">
            <TrendingUp size={18} />
            <span className="text-sm font-medium">Total Actual Spend</span>
          </div>
          <p className="text-3xl font-bold text-zinc-900">${totalActual.toLocaleString()}</p>
          <div className="mt-2 text-sm">
            {totalActual > totalEstimated ? (
              <span className="text-red-500 flex items-center gap-1 font-medium">
                <AlertCircle size={14} /> ${Math.abs(totalActual - totalEstimated).toLocaleString()} Over Budget
              </span>
            ) : (
              <span className="text-emerald-500 font-medium">On Track</span>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 text-zinc-500 mb-2">
            <PieChartIcon size={18} />
            <span className="text-sm font-medium">Remaining (Est.)</span>
          </div>
          <p className="text-3xl font-bold text-zinc-900">${Math.max(0, totalRemaining).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
          <h3 className="font-bold text-zinc-900 text-lg">Expense Breakdown</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-semibold transition-colors">
            <Plus size={16} />
            Add Expense
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Estimated</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Actual</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {items.map((item) => {
                const variance = item.estimated - item.actual;
                const isOver = item.actual > item.estimated && item.estimated > 0;
                
                return (
                  <tr key={item.id} className="hover:bg-zinc-50 transition-colors group">
                    <td className="px-6 py-4 font-semibold text-zinc-900">{item.category}</td>
                    <td className="px-6 py-4 text-zinc-600">${item.estimated.toLocaleString()}</td>
                    <td className="px-6 py-4 font-medium text-zinc-900">${item.actual.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      {item.actual === 0 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-600">Pending</span>
                      ) : isOver ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">Over Budget</span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600">Within Limit</span>
                      )}
                    </td>
                    <td className={cn(
                      "px-6 py-4 text-right font-medium",
                      variance < 0 ? "text-red-500" : variance > 0 ? "text-emerald-500" : "text-zinc-400"
                    )}>
                      {variance === 0 ? '-' : `${variance > 0 ? '+' : ''}${variance.toLocaleString()}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
