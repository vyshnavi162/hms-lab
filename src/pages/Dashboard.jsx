import React from 'react';
import { 
  Activity, 
  Clock, 
  RefreshCw, 
  CheckCircle, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Users,
  TestTube2,
  Truck,
  ClipboardList,
  FileEdit
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';
import { motion } from 'framer-motion';
import { Modal } from '../components/Modal';
import { WorkflowOverview } from '../components/WorkflowOverview';


const data = [
  { name: 'Mon', tests: 40, completed: 24 },
  { name: 'Tue', tests: 30, completed: 13 },
  { name: 'Wed', tests: 20, completed: 98 },
  { name: 'Thu', tests: 27, completed: 39 },
  { name: 'Fri', tests: 18, completed: 48 },
  { name: 'Sat', tests: 23, completed: 38 },
  { name: 'Sun', tests: 34, completed: 43 },
];

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }) => {
  const colorClasses = {
    brand: 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400',
  };

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
        <div className={`flex items-center gap-1 text-sm font-bold ${trend === 'up' ? 'text-brand-600' : 'text-rose-600'}`}>
          {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {trendValue}%
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">{value}</h3>
      </div>
    </div>
  );
};

export const Dashboard = () => {
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsAlertOpen(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 transition-colors duration-300">
      <Modal 
        isOpen={isAlertOpen} 
        onClose={() => setIsAlertOpen(false)} 
        title="Critical Value Alert" 
        type="danger"
      >
        <div className="space-y-4">
           <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800/30 rounded-2xl">
              <p className="text-sm font-bold text-rose-800 dark:text-rose-200">High Potassium Level Detected</p>
              <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">Patient: Robert Brown (UHID-1003)</p>
              <p className="text-lg font-black text-rose-700 dark:text-rose-300 mt-2">6.2 mEq/L</p>
           </div>
           <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This result is in the critical range. Immediate notification to the attending physician is required.
           </p>
           <div className="flex gap-3 mt-6">
              <button onClick={() => setIsAlertOpen(false)} className="flex-1 py-3 bg-rose-600 text-white font-bold rounded-xl shadow-lg shadow-rose-200 dark:shadow-none transition-transform hover:scale-[1.02] active:scale-95">Notify Doctor</button>
              <button onClick={() => setIsAlertOpen(false)} className="flex-1 py-3 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 font-bold rounded-xl transition-colors hover:bg-slate-200 dark:hover:bg-white/10">Dismiss</button>
           </div>
        </div>
      </Modal>

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Lab Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Welcome back, Dr. John. Here's what's happening today.</p>
      </div>

      <WorkflowOverview />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Total Tests Today" value="124" icon={Activity} color="brand" trend="up" trendValue="12" />
        <StatCard title="Pending Samples" value="18" icon={Clock} color="amber" trend="down" trendValue="5" />
        <StatCard title="In Processing" value="24" icon={RefreshCw} color="indigo" trend="up" trendValue="8" />
        <StatCard title="Approved Reports" value="82" icon={CheckCircle} color="emerald" trend="up" trendValue="15" />
        <StatCard title="Critical Alerts" value="3" icon={AlertTriangle} color="rose" trend="down" trendValue="2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Test Volume Statistics</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Weekly breakdown of test requests and completions</p>
              </div>
              <select className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorTests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" strokeOpacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: '#000', color: '#fff'}}
                    itemStyle={{fontWeight: 800}}
                  />
                  <Area type="monotone" dataKey="tests" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorTests)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
               <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Department Load</h3>
               <div className="space-y-5">
                 {[
                   { name: 'Hematology', val: 45, color: 'bg-brand-500' },
                   { name: 'Biochemistry', val: 78, color: 'bg-indigo-500' },
                   { name: 'Microbiology', val: 32, color: 'bg-emerald-500' },
                   { name: 'Pathology', val: 12, color: 'bg-amber-500' },
                 ].map((dept) => (
                   <div key={dept.name} className="space-y-2">
                     <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                       <span className="text-slate-500">{dept.name}</span>
                       <span className="text-slate-800 dark:text-slate-200">{dept.val}%</span>
                     </div>
                     <div className="h-2 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${dept.val}%` }}
                         transition={{ duration: 1.5, ease: "easeOut" }}
                         className={`h-full ${dept.color} shadow-[0_0_12px_rgba(16,185,129,0.3)]`}
                       />
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="glass-card p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Turnaround Time (TAT)</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium">Average time from collection to report</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-black text-slate-800 dark:text-slate-100">42</span>
                  <span className="text-slate-400 mb-1.5 font-bold text-sm uppercase">minutes</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-2 text-brand-600 dark:text-brand-400 text-xs font-black uppercase tracking-wider">
                <TrendingUp size={16} />
                <span>12% faster than last week</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Critical Alerts</h3>
            <div className="space-y-4">
              {[
                { patient: 'Robert Brown', test: 'WBC Count', value: '18.5', time: '10 mins ago', status: 'Stat' },
                { patient: 'Sarah Wilson', test: 'Potassium', value: '6.2', time: '25 mins ago', status: 'Urgent' },
                { patient: 'James Miller', test: 'Glucose', value: '450', time: '40 mins ago', status: 'Stat' },
              ].map((alert, i) => (
                <div key={i} className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800/30 rounded-2xl space-y-3 transition-transform hover:scale-[1.02] cursor-pointer">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-black text-rose-800 dark:text-rose-200">{alert.patient}</span>
                    <span className="px-2 py-0.5 bg-rose-200 dark:bg-rose-500 text-rose-800 dark:text-white text-[9px] font-black rounded-md uppercase tracking-widest">{alert.status}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wide">
                    <span>{alert.test}: {alert.value}</span>
                    <span className="opacity-60">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">View All Alerts</button>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Recent Activity</h3>
            <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-100 dark:before:bg-white/10">
              {[
                { activity: 'Report Approved', patient: 'Alice Smith', time: '5 mins ago', icon: CheckCircle, iconColor: 'text-brand-500' },
                { activity: 'Sample Received', patient: 'Kevin Jones', time: '12 mins ago', icon: Truck, iconColor: 'text-brand-400' },
                { activity: 'New Order', patient: 'Linda White', time: '18 mins ago', icon: ClipboardList, iconColor: 'text-amber-500' },
                { activity: 'Result Entered', patient: 'Mike Brown', time: '24 mins ago', icon: FileEdit, iconColor: 'text-indigo-500' },
              ].map((item, i) => (
                <div key={i} className="relative pl-8 group">
                  <div className={`absolute left-0 top-1 p-1.5 bg-white dark:bg-black rounded-full border border-slate-100 dark:border-white/10 shadow-sm z-10 ${item.iconColor} transition-transform group-hover:scale-125`}>
                    <div className="w-1 h-1 rounded-full bg-current"></div>
                  </div>
                  <div className="cursor-default">
                    <p className="text-sm font-black text-slate-800 dark:text-slate-100 leading-tight uppercase tracking-tight">{item.activity}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Patient: {item.patient}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-600 mt-1 font-black uppercase tracking-widest">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
