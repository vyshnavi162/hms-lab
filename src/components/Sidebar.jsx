import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  UserPlus, 
  FlaskConical, 
  Truck, 
  ListChecks, 
  FileEdit, 
  ShieldCheck, 
  FileCheck, 
  FileText, 
  Settings, 
  Search,
  ChevronRight
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: ClipboardList, label: 'Test Order Queue', path: '/order-queue' },
  { icon: UserPlus, label: 'Lab Registration', path: '/registration' },
  { icon: ShieldCheck, label: 'Billing & Approval', path: '/billing' },
  { icon: FlaskConical, label: 'Sample Collection', path: '/collection' },
  { icon: Truck, label: 'Sample Receiving', path: '/receiving' },
  { icon: ListChecks, label: 'Worklist', path: '/worklist' },
  { icon: FileEdit, label: 'Result Entry', path: '/result-entry' },
  { icon: ShieldCheck, label: 'Verification', path: '/verification' },
  { icon: FileCheck, label: 'Approval', path: '/approval' },
  { icon: FileText, label: 'Final Reports', path: '/reports' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white dark:bg-black border-r border-slate-200 dark:border-white/10 flex flex-col sticky top-0 transition-colors duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-200 dark:shadow-none">
          <FlaskConical size={24} />
        </div>
        <span className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">MediLab <span className="text-brand-600">LIS</span></span>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-100 dark:border-white/10">
        <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-700 dark:text-brand-400 font-bold">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">Dr. John Doe</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Chief Pathologist</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
