import React from 'react';
import { FileQuestion, ChevronLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { useAuthStore } from '../app/stores/useAuthStore';

export const NotFoundPage: React.FC = () => {
  const { setActiveScreen } = useAuthStore();

  return (
    <div 
      id="notfound-page-container" 
      className="min-h-[80vh] flex items-center justify-center p-6 md:p-12 animate-fade-in"
    >
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-xl text-center space-y-6 relative overflow-hidden">
        {/* Subtle background vector design */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-indigo-50 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-rose-50 rounded-full blur-2xl pointer-events-none" />

        {/* Visual Illustration Header */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shadow-inner">
              <FileQuestion className="w-10 h-10 text-indigo-500 animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white rounded-full p-1.5 shadow-md">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* 404 Text */}
        <div className="space-y-2 relative z-10">
          <span className="text-[10px] font-bold text-indigo-600 font-mono tracking-widest uppercase bg-indigo-50 px-2.5 py-1 rounded-full">
            Error Code 404
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Wholesale Route Not Found
          </h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
            The logistical cargo page, catalog SKU index, or supply chain record you are seeking does not exist or has been relocated to another warehouse division.
          </p>
        </div>

        {/* Informative Stats Box */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-left text-[11px] font-mono text-slate-500 space-y-1.5">
          <div className="flex justify-between">
            <span>Requested SKU:</span>
            <span className="font-semibold text-slate-700">ROUTE_UNRESOLVED</span>
          </div>
          <div className="flex justify-between">
            <span>Terminal Division:</span>
            <span className="font-semibold text-slate-700">Apex US Hub B-12</span>
          </div>
          <div className="flex justify-between">
            <span>Access Timestamp:</span>
            <span className="font-semibold text-slate-700">{new Date().toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>Go Back</span>
          </button>
          
          <button
            onClick={() => setActiveScreen('dashboard')}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/10 active:scale-95 cursor-pointer"
          >
            <span>Platform Dashboard</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
