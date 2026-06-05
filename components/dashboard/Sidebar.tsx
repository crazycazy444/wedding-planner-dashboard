"use client";

import React from 'react';
import { 
  LayoutDashboard, 
  CircleDollarSign, 
  ListTodo, 
  Users, 
  Store, 
  Palette, 
  FileText,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type Section = 'overview' | 'budget' | 'checklist' | 'guests' | 'vendors' | 'design' | 'legals';

interface SidebarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

const navItems = [
  { id: 'overview' as Section, label: 'Overview', icon: LayoutDashboard },
  { id: 'budget' as Section, label: 'Budget', icon: CircleDollarSign },
  { id: 'checklist' as Section, label: 'Checklist', icon: ListTodo },
  { id: 'guests' as Section, label: 'Guests', icon: Users },
  { id: 'vendors' as Section, label: 'Vendors', icon: Store },
  { id: 'design' as Section, label: 'Design & Mood', icon: Palette },
  { id: 'legals' as Section, label: 'Legals & Day-Of', icon: FileText },
];

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      <button 
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-zinc-200 transition-transform duration-300 ease-in-out lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
              <span className="text-pink-500 text-3xl">💍</span>
              EverAfter
            </h1>
            <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-semibold">Wedding Planner</p>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    if (window.innerWidth < 1024) setIsOpen(false);
                  }}
                  className={cn(
                    "flex items-center w-full gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive 
                      ? "bg-pink-50 text-pink-600" 
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  )}
                >
                  <Icon size={18} className={isActive ? "text-pink-600" : "text-zinc-400"} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 mt-auto border-t border-zinc-100">
            <div className="bg-zinc-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-zinc-400 uppercase mb-2">Countdown</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-bold text-zinc-900">184</p>
                  <p className="text-[10px] text-zinc-500 uppercase">Days to go</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-zinc-600">Sept 14, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
