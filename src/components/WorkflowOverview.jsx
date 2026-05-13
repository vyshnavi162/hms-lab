import React from 'react';
import { 
  UserCircle, 
  ClipboardList, 
  CreditCard, 
  TestTube2, 
  Barcode, 
  Truck, 
  RefreshCw, 
  FileEdit, 
  Search, 
  FileText, 
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { id: 1, name: 'Doctor Consultation', icon: UserCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 2, name: 'Test Ordered', icon: ClipboardList, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { id: 3, name: 'Billing & Approval', icon: CreditCard, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 4, name: 'Sample Collection', icon: TestTube2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 5, name: 'Barcode Generation', icon: Barcode, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { id: 6, name: 'Sample Transport', icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 7, name: 'Laboratory Processing', icon: RefreshCw, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 8, name: 'Result Entry', icon: FileEdit, color: 'text-pink-500', bg: 'bg-pink-50' },
  { id: 9, name: 'Pathologist Verification', icon: Search, color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 10, name: 'Report Generation', icon: FileText, color: 'text-teal-500', bg: 'bg-teal-50' },
  { id: 11, name: 'Doctor Review', icon: Stethoscope, color: 'text-sky-500', bg: 'bg-sky-50' },
];

export const WorkflowOverview = () => {
  return (
    <div className="glass-card p-8">
      <div className="flex flex-col gap-1 mb-8">
        <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">Laboratory Workflow</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">End-to-end tracking of the clinical laboratory process</p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-white/5 -translate-y-1/2 hidden xl:block" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-11 gap-6">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className={`w-14 h-14 rounded-2xl ${step.bg} dark:bg-white/5 flex items-center justify-center mb-3 shadow-sm border border-white dark:border-white/5 relative z-10 transition-transform group-hover:scale-110 group-hover:shadow-lg`}>
                <step.icon size={24} className={step.color} />
                
                {/* Status Dot */}
                {index < 4 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  </div>
                )}
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Step {step.id}</span>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight px-1">{step.name}</p>
              </div>

              {/* Mobile Arrow */}
              {index < steps.length - 1 && (
                <div className="absolute top-7 -right-3 text-slate-200 dark:text-white/5 hidden xl:block">
                  <ChevronRight size={16} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-10 p-4 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/20 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
          <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Live Status: Batch #8842 is currently at <span className="underline">Step 7: Laboratory Processing</span></p>
        </div>
        <button className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest hover:underline">View Live Tracker</button>
      </div>
    </div>
  );
};
