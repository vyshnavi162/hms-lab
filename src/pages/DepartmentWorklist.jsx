import React from 'react';
import { 
  RefreshCw, 
  Search, 
  Filter, 
  FlaskConical, 
  Microscope, 
  Activity, 
  Dna, 
  ShieldCheck, 
  Layers,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { testOrders, labDepartments } from '../data/mockData';

export const DepartmentWorklist = () => {
  const [activeDept, setActiveDept] = React.useState('hem');
  const [searchTerm, setSearchTerm] = React.useState('');

  const departments = [
    { id: 'hem', name: 'Hematology', icon: Microscope, color: 'text-brand-500', bg: 'bg-brand-50' },
    { id: 'bio', name: 'Biochemistry', icon: FlaskConical, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { id: 'mic', name: 'Microbiology', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'pat', name: 'Pathology', icon: Layers, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'imm', name: 'Immunology', icon: ShieldCheck, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 'mol', name: 'Molecular', icon: Dna, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const filteredOrders = testOrders.filter(order => {
    const matchesDept = departments.find(d => d.id === activeDept)?.name === order.dept;
    const matchesSearch = order.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Laboratory Processing</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">Step 7: Real-time department worklists & analyzer integration</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search Patient / Order ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold focus:ring-2 focus:ring-brand-500/20 outline-none w-64 transition-all"
            />
          </div>
          <button className="p-2.5 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-200 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Department Selection Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-4 no-scrollbar">
        {departments.map((dept) => (
          <button
            key={dept.id}
            onClick={() => setActiveDept(dept.id)}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all min-w-[180px] ${
              activeDept === dept.id 
                ? 'bg-white dark:bg-slate-900 border-brand-500 shadow-lg shadow-brand-100 dark:shadow-none' 
                : 'bg-slate-50 dark:bg-white/5 border-transparent hover:border-slate-200'
            }`}
          >
            <div className={`p-2 rounded-lg ${dept.bg} dark:bg-white/10 ${dept.color}`}>
              <dept.icon size={20} />
            </div>
            <div className="text-left">
              <p className={`text-sm font-black uppercase tracking-tight ${activeDept === dept.id ? 'text-slate-800 dark:text-white' : 'text-slate-500'}`}>
                {dept.name}
              </p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                {testOrders.filter(o => o.dept === dept.name).length} Orders
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Worklist */}
        <div className="lg:col-span-2 space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={order.id} 
                className="glass-card p-5 group hover:border-brand-300 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center font-black text-slate-400 group-hover:text-brand-500 transition-colors">
                      {order.patientName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">{order.patientName}</h4>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                          order.priority === 'Stat' ? 'bg-rose-100 text-rose-600' : 
                          order.priority === 'Urgent' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {order.priority}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-500 mt-0.5">
                        {order.id} • {order.test}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      <Clock size={12} />
                      Ordered: {order.date.split(' ')[1]} {order.date.split(' ')[2]}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black text-brand-600 uppercase tracking-widest">In Processing</span>
                      <RefreshCw size={14} className="text-brand-500 animate-spin" />
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 w-1/3 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass-card p-20 flex flex-col items-center justify-center text-slate-400">
              <Layers size={48} className="mb-4 opacity-20" />
              <p className="font-bold">No pending orders in this department</p>
            </div>
          )}
        </div>

        {/* Analyzer Integration & Stats */}
        <div className="space-y-6">
          <div className="glass-card p-6 bg-slate-900 border-slate-800">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Activity size={14} className="text-brand-500" />
              Analyzer Connectivity
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Cobas 6000', status: 'Online', load: 65, color: 'text-emerald-500' },
                { name: 'Sysmex XN-1000', status: 'Processing', load: 88, color: 'text-brand-500' },
                { name: 'Mindray BC-5380', status: 'Idle', load: 0, color: 'text-slate-500' },
                { name: 'Radiometer ABL90', status: 'Calibration', load: 15, color: 'text-amber-500' },
              ].map((analyzer) => (
                <div key={analyzer.name} className="space-y-2 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-black text-slate-300 uppercase tracking-tight">{analyzer.name}</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${analyzer.color}`}>{analyzer.status}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${analyzer.color.replace('text', 'bg')} transition-all duration-1000`} 
                      style={{ width: `${analyzer.load}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 bg-brand-600 hover:bg-brand-700 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all shadow-lg shadow-brand-900/40">
              Manage Analyzers
            </button>
          </div>

          <div className="glass-card p-6 border-rose-100 dark:border-rose-900/20">
             <h3 className="text-xs font-black text-rose-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <AlertTriangle size={14} />
              Critical Alerts (3)
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-800/20">
                <p className="text-[10px] font-black text-rose-800 dark:text-rose-200 uppercase tracking-tight">Potassium High (6.2)</p>
                <p className="text-[10px] font-bold text-rose-600 mt-0.5">Patient: Robert Brown</p>
              </div>
              <div className="p-3 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-800/20">
                <p className="text-[10px] font-black text-rose-800 dark:text-rose-200 uppercase tracking-tight">WBC Count High (18.5)</p>
                <p className="text-[10px] font-bold text-rose-600 mt-0.5">Patient: John Doe</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
