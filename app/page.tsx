"use client";

import React, { useState } from 'react';
import { Sidebar, Section } from '@/components/dashboard/Sidebar';
import { BudgetTracker } from '@/components/dashboard/BudgetTracker';
import { ChecklistTimeline } from '@/components/dashboard/ChecklistTimeline';
import { GuestList } from '@/components/dashboard/GuestList';
import { VendorHub } from '@/components/dashboard/VendorHub';
import { DesignRegistry } from '@/components/dashboard/DesignRegistry';
import { LegalsDayOf } from '@/components/dashboard/LegalsDayOf';
import { InteractivePlanner } from '@/components/dashboard/InteractivePlanner';
import { cn } from '@/lib/utils';

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewView />;
      case 'budget':
        return <BudgetView />;
      case 'checklist':
        return <ChecklistView />;
      case 'guests':
        return <GuestsView />;
      case 'vendors':
        return <VendorsView />;
      case 'design':
        return <DesignView />;
      case 'legals':
        return <LegalsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

// Placeholder Views
function OverviewView() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Welcome back, Sarah & James</h2>
        <p className="text-zinc-500 mt-1">Here's what's happening with your wedding planning today.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {[
          { label: 'Budget Used', value: '$12,450', total: '$35,000', color: 'bg-blue-500' },
          { label: 'Tasks Completed', value: '24', total: '86', color: 'bg-green-500' },
          { label: 'RSVPs Received', value: '42', total: '150', color: 'bg-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{stat.value}</span>
              <span className="text-sm text-zinc-400">/ {stat.total}</span>
            </div>
            <div className="mt-4 h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full", stat.color)} 
                style={{ width: `${(parseInt(stat.value.replace(/[^0-9]/g, '')) / parseInt(stat.total.replace(/[^0-9]/g, ''))) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <InteractivePlanner />
    </div>
  );
}

function BudgetView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Budget Tracker</h2>
        <p className="text-zinc-500 mt-1">Manage your wedding expenses and track your spending.</p>
      </header>
      <BudgetTracker />
    </div>
  );
}

function ChecklistView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Planning Timeline</h2>
        <p className="text-zinc-500 mt-1">Stay on top of your tasks and milestones.</p>
      </header>
      <ChecklistTimeline />
    </div>
  );
}
function GuestsView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Guest Management</h2>
        <p className="text-zinc-500 mt-1">Track RSVPs, manage your guest list, and handle dietary requirements.</p>
      </header>
      <GuestList />
    </div>
  );
}
function VendorsView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Vendor Marketplace</h2>
        <p className="text-zinc-500 mt-1">Manage your team of professionals and track their contracts.</p>
      </header>
      <VendorHub />
    </div>
  );
}
function DesignView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Design & Registry</h2>
        <p className="text-zinc-500 mt-1">Keep your wedding theme consistent and manage your gifts.</p>
      </header>
      <DesignRegistry />
    </div>
  );
}
function LegalsView() { 
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Legals & Day-Of</h2>
        <p className="text-zinc-500 mt-1">Finalize legal documents and view your wedding day runsheet.</p>
      </header>
      <LegalsDayOf />
    </div>
  );
}

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{title}</h2>
        <p className="text-zinc-500 mt-1">Manage your {title.toLowerCase()} here.</p>
      </header>
      <div className="mt-12 p-12 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
        <p className="text-zinc-400">{title} module is under construction.</p>
      </div>
    </div>
  );
}
