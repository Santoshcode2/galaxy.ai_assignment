
import React from 'react';

export default function HistorySidebar() {
  return (
    <aside className="w-80 bg-white border-l border-slate-200 p-4 h-full hidden md:flex flex-col">
      <h2 className="font-bold text-slate-800 mb-4">History</h2>
      <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
        No runs yet
      </div>
    </aside>
  );
}