import React from 'react';
import { Truck, CheckCircle2, XCircle, AlertCircle, Search, Barcode, Filter } from 'lucide-react';

export const SampleReceiving = () => {
  const pendingSamples = [
    { id: 'ACC-8842-1', type: 'Serum', patient: 'John Doe', time: '10 mins ago', status: 'In Transit' },
    { id: 'ACC-8842-2', type: 'Whole Blood', patient: 'John Doe', time: '12 mins ago', status: 'In Transit' },
    { id: 'ACC-9901-1', type: 'Urine', patient: 'Sarah Wilson', time: '25 mins ago', status: 'In Transit' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Sample Receiving</h1>
          <p className="text-slate-500">Acknowledge receipt and verify integrity of incoming specimens.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-hospital-600 text-white rounded-xl font-bold shadow-lg shadow-hospital-200">
          <Barcode size={18} />
          Scan Incoming Batch
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
               <h3 className="text-sm font-bold text-slate-800">Pending Receipt</h3>
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input type="text" placeholder="Search..." className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs" />
               </div>
            </div>
            <div className="divide-y divide-slate-100">
               {pendingSamples.map((sample) => (
                 <div key={sample.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4">
                       <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Truck size={18} />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-800">{sample.id}</p>
                          <p className="text-xs text-slate-500 font-medium">{sample.patient} • {sample.type}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Accept">
                          <CheckCircle2 size={20} />
                       </button>
                       <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Reject">
                          <XCircle size={20} />
                       </button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="glass-card p-6">
              <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Integrity Check</h3>
              <div className="space-y-4">
                 {[
                   { label: 'Hemolysis', status: 'None' },
                   { label: 'Clotted', status: 'None' },
                   { label: 'Insufficient Volume', status: 'No' },
                   { label: 'Leaking Container', status: 'No' },
                 ].map(check => (
                   <div key={check.label} className="flex justify-between items-center">
                      <span className="text-xs font-medium text-slate-600">{check.label}</span>
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">PASS</span>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-6 py-2.5 bg-slate-800 text-white text-xs font-bold rounded-xl">Bulk Accept Batch</button>
           </div>

           <div className="glass-card p-6 bg-amber-50 border-amber-100">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                 <AlertCircle size={18} />
                 <h4 className="font-bold text-sm">Rejection Protocol</h4>
              </div>
              <p className="text-xs text-amber-600 leading-relaxed mb-4">Rejected samples must be tagged with a reason and the department notified immediately for re-collection.</p>
              <button className="w-full py-2 bg-white border border-amber-200 text-amber-700 text-xs font-bold rounded-lg">View Rejection Reasons</button>
           </div>
        </div>
      </div>
    </div>
  );
};
