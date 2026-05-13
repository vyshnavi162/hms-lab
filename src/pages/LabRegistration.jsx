import React, { useState } from 'react';
import { User, Phone, MapPin, Search, Calendar, ChevronDown, Save, Printer, Fingerprint, Barcode, FlaskConical, AlertCircle, Building2, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

export const LabRegistration = () => {
  const [formData, setFormData] = useState({
    uhid: '',
    name: '',
    age: '',
    gender: 'Male',
    mobile: '',
    doctor: '',
    dept: '',
    priority: 'Regular',
    building: 'Main Block',
    ward: '',
    bed: '',
    tests: ['CBC', 'Lipid Profile', 'HbA1c']
  });

  const priorities = [
    { label: 'Regular', color: 'bg-brand-500', text: 'text-brand-600', darkText: 'dark:text-brand-400' },
    { label: 'Urgent', color: 'bg-amber-500', text: 'text-amber-600', darkText: 'dark:text-amber-400' },
    { label: 'Critical', color: 'bg-rose-500', text: 'text-rose-600', darkText: 'dark:text-rose-400' }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto transition-colors duration-300 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Lab Registration</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Register new patients and assign laboratory protocols.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm">
            <Printer size={18} />
            Print Form
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 dark:shadow-none">
            <Save size={18} />
            Save & Register
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Patient Details Card */}
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-3 uppercase tracking-widest">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-xl">
                  <User size={18} />
                </div>
                Patient Information
              </h3>
              <span className="text-[10px] font-black bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-full uppercase tracking-widest">In-Patient</span>
            </div>
            
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-2 lg:col-span-1">
                <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">UHID / Patient ID</label>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search or Enter UHID" 
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:text-slate-200 transition-all font-bold" 
                  />
                </div>
              </div>
              
              <div className="space-y-2 lg:col-span-2">
                <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Patient Full Name" 
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:text-slate-200 transition-all font-bold" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Age</label>
                  <input type="number" placeholder="Age" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Gender</label>
                  <select className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold appearance-none">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Mobile Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={16} />
                  <input type="tel" placeholder="+91 00000 00000" className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Aadhaar / Gov ID</label>
                <div className="relative group">
                  <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={16} />
                  <input type="text" placeholder="XXXX-XXXX-XXXX" className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Location Section (Building/Ward/Bed) */}
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-3 uppercase tracking-widest">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <Building2 size={18} />
                </div>
                Hospital Location Details
              </h3>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Building Block</label>
                  <select className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold appearance-none">
                    <option>Main Surgical Block</option>
                    <option>OPD Tower A</option>
                    <option>Emergency Unit</option>
                    <option>Diagnostics Wing</option>
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Ward / Floor</label>
                  <input type="text" placeholder="e.g. ICU - 2nd Floor" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Bed Number</label>
                  <input type="text" placeholder="e.g. BED-402" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
               </div>
            </div>
          </div>

          {/* Test Assignment Card */}
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-3 uppercase tracking-widest">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-xl">
                  <FlaskConical size={18} />
                </div>
                Clinical Protocol & Tests
              </h3>
            </div>
            <div className="p-8 space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Referring Clinician</label>
                    <input type="text" placeholder="Dr. Sarah Wilson, MD" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Clinical Specialty</label>
                    <input type="text" placeholder="Cardiology / Internal Medicine" className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                  </div>
               </div>

               <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Laboratory Test Portfolio</label>
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={16} />
                    <input type="text" placeholder="Search and add clinical tests (e.g. CBC, Liver Function...)" className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-500/20 dark:text-slate-200 font-bold" />
                  </div>
               </div>

               <div className="p-6 bg-brand-50/30 dark:bg-white/5 rounded-3xl border border-brand-100/50 dark:border-white/10 min-h-[120px] flex flex-wrap gap-3 items-start content-start">
                  {formData.tests.map(test => (
                    <motion.span 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      key={test} 
                      className="px-4 py-2 bg-white dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800/50 text-brand-700 dark:text-brand-300 text-xs font-black rounded-xl flex items-center gap-3 shadow-sm"
                    >
                      {test}
                      <button className="text-brand-300 hover:text-brand-600 dark:hover:text-brand-100 transition-colors text-lg line-none">&times;</button>
                    </motion.span>
                  ))}
                  <span className="text-[10px] text-slate-400 italic mt-2 font-bold uppercase tracking-widest">Add more protocols...</span>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column - Submission & Summary */}
        <div className="space-y-8 lg:col-span-1">
           <div className="glass-card p-8 space-y-8 sticky top-28">
              <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Registration Summary</h3>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Clinical Priority</label>
                  <div className="flex flex-col gap-2">
                    {priorities.map(p => (
                      <button 
                        key={p.label} 
                        onClick={() => setFormData({...formData, priority: p.label})}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-all duration-200 ${
                          formData.priority === p.label 
                            ? `${p.color} border-transparent text-white shadow-xl shadow-brand-200 dark:shadow-none scale-[1.02]` 
                            : 'bg-white dark:bg-white/5 border-slate-100 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-brand-200'
                        }`}
                      >
                        <span className="text-xs font-black uppercase tracking-widest">{p.label}</span>
                        {formData.priority === p.label && <AlertCircle size={14} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Financial Summary</label>
                  <div className="p-5 bg-emerald-50 dark:bg-brand-900/20 border border-emerald-100 dark:border-brand-800/50 rounded-3xl space-y-3">
                    <div className="flex items-center justify-between text-emerald-800 dark:text-brand-300">
                      <CreditCard size={18} />
                      <span className="text-xs font-black uppercase tracking-[0.1em]">Paid in Full</span>
                    </div>
                    <div className="text-2xl font-black text-emerald-900 dark:text-brand-100 tracking-tight">₹ 2,450.00</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 dark:border-white/10 space-y-4">
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-slate-400 uppercase tracking-widest">Accession</span>
                  <span className="text-slate-800 dark:text-slate-200 font-black">ACC-2026-8842</span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-slate-400 uppercase tracking-widest">Barcode Label</span>
                  <span className="text-slate-800 dark:text-slate-200 font-black">3 Clinical Units</span>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 dark:bg-brand-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-black dark:hover:bg-brand-700 transition-all shadow-xl shadow-slate-200 dark:shadow-none">
                  <Barcode size={18} />
                  Print Barcodes
                </button>
                <button className="w-full flex items-center justify-center gap-3 py-4 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-slate-200 dark:hover:bg-white/10 transition-all">
                  Queue to Billing
                </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
