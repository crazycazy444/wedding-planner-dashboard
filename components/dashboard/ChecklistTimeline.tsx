"use client";

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Calendar,
  AlertCircle,
  Plus,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Task {
  id: string;
  title: string;
  dueDate: string;
  status: 'completed' | 'pending' | 'overdue';
  category: string;
  assignee: string;
}

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Book Venue', dueDate: '12 months out', status: 'completed', category: 'Logistics', assignee: 'Sarah' },
  { id: '2', title: 'Choose Photographer', dueDate: '11 months out', status: 'completed', category: 'Media', assignee: 'James' },
  { id: '3', title: 'Buy Wedding Dress', dueDate: '9 months out', status: 'completed', category: 'Attire', assignee: 'Sarah' },
  { id: '4', title: 'Send Save the Dates', dueDate: '8 months out', status: 'pending', category: 'Guests', assignee: 'Both' },
  { id: '5', title: 'Book Catering Tasting', dueDate: '6 months out', status: 'pending', category: 'Food', assignee: 'James' },
  { id: '6', title: 'Finalize Guest List', dueDate: '6 months out', status: 'overdue', category: 'Guests', assignee: 'Sarah' },
  { id: '7', title: 'Order Invitations', dueDate: '5 months out', status: 'pending', category: 'Guests', assignee: 'Both' },
];

export function ChecklistTimeline() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    overdue: tasks.filter(t => t.status === 'overdue').length,
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px] bg-white p-4 rounded-xl border border-zinc-200">
          <p className="text-sm text-zinc-500 font-medium">Completion Rate</p>
          <div className="flex items-center gap-4 mt-1">
            <span className="text-2xl font-bold text-zinc-900">{Math.round((stats.completed / stats.total) * 100)}%</span>
            <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-pink-500 rounded-full" 
                style={{ width: `${(stats.completed / stats.total) * 100}%` }}
              />
            </div>
          </div>
        </div>
        <div className="bg-red-50 p-4 rounded-xl border border-red-100 min-w-[150px]">
          <p className="text-sm text-red-600 font-medium">Overdue Tasks</p>
          <p className="text-2xl font-bold text-red-700 mt-1">{stats.overdue}</p>
        </div>
        <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-xl font-bold transition-colors flex items-center gap-2 self-center h-fit">
          <Plus size={20} />
          New Task
        </button>
      </div>

      <div className="space-y-12 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-100">
        {['12 months out', '9 months out', '6 months out', '5 months out'].map((milestone) => (
          <div key={milestone} className="relative pl-12">
            <div className="absolute left-0 top-0 w-9 h-9 bg-white border-4 border-pink-100 rounded-full flex items-center justify-center z-10 shadow-sm">
              <Calendar size={14} className="text-pink-600" />
            </div>
            
            <h3 className="text-lg font-bold text-zinc-900 mb-4">{milestone}</h3>
            
            <div className="grid gap-3">
              {tasks
                .filter(task => task.dueDate === milestone)
                .map((task) => (
                  <div 
                    key={task.id} 
                    className={cn(
                      "group flex items-center gap-4 p-4 rounded-2xl bg-white border transition-all hover:shadow-md",
                      task.status === 'completed' ? "border-zinc-100 opacity-75" : "border-zinc-200"
                    )}
                  >
                    <button className={cn(
                      "shrink-0 transition-colors",
                      task.status === 'completed' ? "text-emerald-500" : "text-zinc-300 group-hover:text-pink-400"
                    )}>
                      {task.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                    </button>
                    
                    <div className="flex-1">
                      <h4 className={cn(
                        "font-semibold text-zinc-900",
                        task.status === 'completed' && "line-through text-zinc-400"
                      )}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs font-medium text-zinc-400 px-2 py-0.5 bg-zinc-100 rounded-md">
                          {task.category}
                        </span>
                        <span className="text-xs text-zinc-400 flex items-center gap-1">
                          <Users size={12} /> {task.assignee}
                        </span>
                      </div>
                    </div>

                    {task.status === 'overdue' && (
                      <span className="flex items-center gap-1 text-xs font-bold text-red-500 uppercase">
                        <AlertCircle size={14} /> Overdue
                      </span>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
