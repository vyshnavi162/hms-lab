import React from 'react';
import { 
  CreditCard, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  ShieldCheck, 
  Clock,
  ExternalLink,
  Receipt,
  User,
  Building2,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { testOrders } from '../data/mockData';

export const BillingApproval = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedOrder, setSelectedOrder] = React.useState(null);

  const filteredOrders = testOrders.filter(order => 
    order.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Step 2: Billing & Approval</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">Verification of Category, Eligibility, and Payment Status before collection.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search Patient / UHID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold focus:ring-2 focus:ring-brand-500/20 outline-none w-64 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Patient Queue</h3>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 text-[9px] font-black uppercase rounded">General</span>
                 <span className="px-2 py-0.5 bg-purple-50 dark:bg-purple-900/20 text-purple-600 text-[9px] font-black uppercase rounded">Insurance</span>
                 <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 text-amber-600 text-[9px] font-black uppercase rounded">Corporate</span>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {filteredOrders.map((order) => (
                <button 
                  key={order.id} 
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-all group ${
                    selectedOrder?.id === order.id ? 'bg-brand-50/30 dark:bg-brand-900/10 border-l-4 border-brand-500' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-colors ${
                       order.patientCategory === 'General' ? 'bg-blue-50 border-blue-100 text-blue-500' :
                       order.patientCategory === 'Insurance' ? 'bg-purple-50 border-purple-100 text-purple-500' :
                       'bg-amber-50 border-amber-100 text-amber-500'
                    }`}>
                      {order.patientCategory === 'General' ? <User size={20} /> : 
                       order.patientCategory === 'Insurance' ? <ShieldCheck size={20} /> : <Building2 size={20} />}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">{order.patientName}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{order.id} • {order.test}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right flex flex-col items-end gap-1">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                      order.billingStatus === 'Paid' ? 'bg-emerald-100 text-emerald-600' : 
                      order.billingStatus === 'Unpaid' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {order.billingStatus}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{order.patientCategory}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Details and Approval Panel */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {selectedOrder ? (
              <motion.div 
                key={selectedOrder.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card flex flex-col h-full sticky top-8"
              >
                <div className="p-6 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">Billing Detail</h3>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors"><ExternalLink size={18} /></button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10">
                      <span className="text-xs font-bold text-slate-500 uppercase">Patient Category</span>
                      <span className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase">{selectedOrder.patientCategory}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10">
                      <span className="text-xs font-bold text-slate-500 uppercase">Insurance Provider</span>
                      <span className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase">{selectedOrder.patientCategory === 'Insurance' ? 'Cigna Healthcare' : 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10">
                      <span className="text-xs font-bold text-slate-500 uppercase">Test Amount</span>
                      <span className="text-sm font-black text-brand-600">₹ 1,250.00</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Step 2 Checklist</h4>
                  
                  <div className="space-y-3">
                    {[
                      { label: 'Patient Category Verified', checked: true },
                      { label: 'Insurance/Corporate Approval', checked: selectedOrder.insuranceStatus === 'Approved' || selectedOrder.patientCategory === 'General' },
                      { label: 'Corporate Eligibility Check', checked: selectedOrder.patientCategory !== 'Corporate' || true },
                      { label: 'Payment Status Confirmed', checked: selectedOrder.billingStatus === 'Paid' },
                    ].map((check, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{check.label}</span>
                        {check.checked ? (
                          <CheckCircle2 size={16} className="text-emerald-500" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-slate-200 dark:border-white/10" />
                        )}
                      </div>
                    ))}
                  </div>

                  {selectedOrder.patientCategory === 'General' && selectedOrder.billingStatus === 'Unpaid' && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/20 rounded-2xl flex items-center gap-3">
                      <AlertCircle className="text-blue-500" size={18} />
                      <p className="text-[11px] font-bold text-blue-800 dark:text-blue-300 uppercase leading-relaxed">
                        General Patient: Collect payment immediately to proceed to collection.
                      </p>
                    </div>
                  )}

                  {(selectedOrder.patientCategory === 'Insurance' || selectedOrder.patientCategory === 'Corporate') && selectedOrder.insuranceStatus === 'Pending' && (
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/20 rounded-2xl flex items-center gap-3">
                      <Clock className="text-amber-500" size={18} />
                      <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase leading-relaxed">
                        Awaiting TPA/Corporate approval. Cannot proceed to Step 3 until approved.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-slate-50 dark:bg-white/5 border-t border-slate-100 dark:border-white/10">
                  {selectedOrder.billingStatus === 'Unpaid' && selectedOrder.patientCategory === 'General' ? (
                    <button className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-brand-200 dark:shadow-none flex items-center justify-center gap-2">
                      <CreditCard size={18} />
                      Process Payment (₹ 1,250)
                    </button>
                  ) : selectedOrder.insuranceStatus === 'Pending' ? (
                    <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-amber-200 dark:shadow-none flex items-center justify-center gap-2">
                      <Lock size={18} />
                      Request Fast-Track Approval
                    </button>
                  ) : (
                    <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-emerald-200 dark:shadow-none flex items-center justify-center gap-2">
                      <CheckCircle2 size={18} />
                      Step 2 Complete: Proceed
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="glass-card h-full flex flex-col items-center justify-center text-slate-400 p-20 border-dashed">
                <Receipt size={48} className="opacity-20 mb-4" />
                <h3 className="text-lg font-black uppercase tracking-tight">Select Patient</h3>
                <p className="text-sm font-medium mt-1">Select an order from the queue to verify billing details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
