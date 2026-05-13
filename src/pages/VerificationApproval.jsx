import React from 'react';
import { 
  ShieldCheck, 
  Search, 
  FileCheck, 
  AlertCircle, 
  ChevronRight, 
  Eye, 
  CheckCircle2, 
  XCircle,
  FileText,
  Printer,
  Share2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { testOrders, testResults } from '../data/mockData';

export const VerificationApproval = () => {
  const [selectedOrder, setSelectedOrder] = React.useState(null);
  const [activeTab, setActiveTab] = React.useState('verification');

  const pendingVerification = testOrders.filter(o => o.status === 'Result Entered');
  const pendingApproval = testOrders.filter(o => o.status === 'Verified');

  const currentList = activeTab === 'verification' ? pendingVerification : pendingApproval;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Pathologist Portal</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">Steps 9 & 10: Result Verification & Medical Approval</p>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-slate-200 dark:border-white/10">
          <button 
            onClick={() => setActiveTab('verification')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'verification' ? 'bg-white dark:bg-slate-800 text-brand-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Verification ({pendingVerification.length})
          </button>
          <button 
            onClick={() => setActiveTab('approval')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'approval' ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Final Approval ({pendingApproval.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Queue List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Pending Queue</h3>
              <div className="flex items-center gap-2 text-[10px] font-black text-brand-600 uppercase">
                <Clock size={12} />
                Live
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5 max-h-[600px] overflow-y-auto custom-scrollbar">
              {currentList.length > 0 ? currentList.map((order) => (
                <button 
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full p-5 text-left transition-all hover:bg-slate-50 dark:hover:bg-white/5 ${
                    selectedOrder?.id === order.id ? 'bg-brand-50/50 dark:bg-brand-900/10 border-l-4 border-brand-500' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase">{order.patientName}</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase">{order.id}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{order.test}</span>
                    <ChevronRight size={14} className="text-slate-300" />
                  </div>
                </button>
              )) : (
                <div className="p-10 text-center text-slate-400">
                  <ShieldCheck size={32} className="mx-auto mb-3 opacity-20" />
                  <p className="text-xs font-bold uppercase tracking-widest">Queue Clear</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detail View */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {selectedOrder ? (
              <motion.div 
                key={selectedOrder.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-card overflow-hidden h-full flex flex-col"
              >
                <div className="p-6 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-white/10">
                      <FileText className="text-brand-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">{selectedOrder.patientName}</h3>
                      <p className="text-xs font-bold text-slate-500 uppercase">{selectedOrder.test} • Order ID: {selectedOrder.id}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2.5 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 transition-colors">
                      <Printer size={18} />
                    </button>
                    <button className="p-2.5 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 transition-colors">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="p-8 flex-1">
                  <div className="mb-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/20 rounded-2xl flex items-center gap-3">
                    <AlertCircle className="text-amber-500" size={18} />
                    <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase">Warning: Abnormal WBC Count detected. Correlate with clinical history.</p>
                  </div>

                  <table className="w-full">
                    <thead>
                      <tr className="text-left border-b border-slate-100 dark:border-white/10">
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Parameter</th>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Value</th>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Unit</th>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Reference Range</th>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                      {testResults.map((res, i) => (
                        <tr key={i} className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                          <td className="py-4 text-sm font-bold text-slate-700 dark:text-slate-200">{res.parameter}</td>
                          <td className={`py-4 text-sm font-black ${res.critical ? 'text-rose-600' : 'text-slate-800 dark:text-white'}`}>{res.value}</td>
                          <td className="py-4 text-xs font-bold text-slate-500">{res.unit}</td>
                          <td className="py-4 text-xs font-bold text-slate-500">{res.range}</td>
                          <td className="py-4">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                              res.status === 'High' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                            }`}>
                              {res.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-10">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Pathologist Interpretation</h4>
                    <textarea 
                      className="w-full h-32 p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                      placeholder="Enter clinical notes or interpretation here..."
                      defaultValue="Clinical correlation suggested. Repeat testing if symptoms persist."
                    />
                  </div>
                </div>

                <div className="p-6 bg-slate-50 dark:bg-white/5 border-t border-slate-100 dark:border-white/10 flex gap-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-emerald-200 dark:shadow-none">
                    <CheckCircle2 size={18} />
                    {activeTab === 'verification' ? 'Verify Results' : 'Final Approve'}
                  </button>
                  <button className="px-8 flex items-center justify-center gap-2 py-4 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-rose-100 transition-all">
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="glass-card h-full flex flex-col items-center justify-center text-slate-400 p-20 border-dashed">
                <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <Eye size={40} className="opacity-20" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight">No Order Selected</h3>
                <p className="text-sm font-medium mt-1">Select an order from the queue to review and {activeTab}</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
