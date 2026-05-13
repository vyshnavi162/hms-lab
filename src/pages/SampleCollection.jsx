import React from 'react';
import { 
  FlaskConical, 
  Barcode as BarcodeIcon, 
  Clock, 
  User, 
  MapPin, 
  ChevronRight, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export const SampleCollection = () => {
  const activeSamples = [
    { 
      id: 'ACC-8842-1', 
      type: 'Serum (Yellow Top)', 
      container: '5mL SST Tube', 
      tests: ['Lipid Profile', 'LFT', 'KFT'],
      status: 'Pending',
      patient: 'John Doe',
      uhid: 'UHID-1001'
    },
    { 
      id: 'ACC-8842-2', 
      type: 'Whole Blood (Purple Top)', 
      container: '3mL EDTA Tube', 
      tests: ['CBC', 'HbA1c'],
      status: 'Collected',
      patient: 'John Doe',
      uhid: 'UHID-1001'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Sample Collection</h1>
          <p className="text-slate-500">Collect and label specimens from registered patients.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <BarcodeIcon size={18} />
            Reprint Labels
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Patient Selection & Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 border-l-4 border-l-hospital-600">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-hospital-100 rounded-2xl flex items-center justify-center text-hospital-700">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">John Doe</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">UHID-1001</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold uppercase">Age/Gender</span>
                <span className="text-slate-800 font-bold">45 / Male</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold uppercase">Ward/Dept</span>
                <span className="text-slate-800 font-bold">OPD / Cardiology</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold uppercase">Order Time</span>
                <span className="text-slate-800 font-bold">10:30 AM</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100">
               <div className="flex items-center gap-2 text-rose-600 mb-2">
                  <AlertCircle size={14} />
                  <span className="text-[10px] font-bold uppercase">Patient Alerts</span>
               </div>
               <p className="text-xs font-bold text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">Known Allergy: Penicillin</p>
            </div>
          </div>
          
          <div className="glass-card p-6 bg-slate-800 text-white">
             <h4 className="font-bold mb-4">Collection Progress</h4>
             <div className="flex items-end justify-between mb-2">
                <span className="text-2xl font-bold">1 / 2</span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Samples</span>
             </div>
             <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-hospital-500 w-1/2 rounded-full shadow-[0_0_8px_rgba(14,165,233,0.5)]"></div>
             </div>
          </div>
        </div>

        {/* Collection Worklist */}
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeSamples.map((sample, i) => (
              <motion.div 
                key={sample.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card overflow-hidden border-2 ${sample.status === 'Collected' ? 'border-emerald-500/50' : 'border-transparent'}`}
              >
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${sample.status === 'Collected' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                         <FlaskConical size={20} />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-slate-800">{sample.id}</p>
                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sample.status}</p>
                      </div>
                   </div>
                   {sample.status === 'Collected' && <CheckCircle2 className="text-emerald-500" size={24} />}
                </div>
                
                <div className="p-6 space-y-4">
                   <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">Specimen Type</p>
                      <p className="text-sm font-bold text-slate-800">{sample.type}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">Container</p>
                      <p className="text-sm font-medium text-slate-700">{sample.container}</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">Associated Tests</p>
                      <div className="flex flex-wrap gap-2">
                        {sample.tests.map(t => (
                          <span key={t} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="p-4 bg-slate-50/50 border-t border-slate-100">
                  {sample.status === 'Pending' ? (
                    <button className="w-full py-2.5 bg-hospital-600 text-white font-bold rounded-xl hover:bg-hospital-700 transition-all shadow-md">
                      Confirm Collection
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-50">
                        Edit Time
                      </button>
                      <button className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-50">
                        Print Barcode
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-8 bg-gradient-to-br from-hospital-50 to-white border border-hospital-100">
             <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="p-6 bg-white rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center gap-4">
                   <div className="w-48 h-12 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <BarcodeIcon size={64} className="text-slate-300 opacity-50" />
                   </div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">ACC-8842-1-SER</p>
                </div>
                <div className="flex-1 space-y-4">
                   <h3 className="text-xl font-bold text-hospital-800">Barcode Verification</h3>
                   <p className="text-slate-600 text-sm leading-relaxed">
                      Scan the barcode on the collected tube to verify and sync with the system. 
                      Ensure the label is placed vertically and is not wrinkled for accurate machine reading.
                   </p>
                   <div className="flex items-center gap-3">
                      <button className="px-6 py-2 bg-hospital-600 text-white font-bold text-sm rounded-xl hover:bg-hospital-700 transition-all">Scan Now</button>
                      <button className="px-6 py-2 bg-white border border-slate-200 text-slate-600 font-bold text-sm rounded-xl">Manual Entry</button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
