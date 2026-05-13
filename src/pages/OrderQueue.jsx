import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, FileCheck, ArrowRight } from 'lucide-react';
import { testOrders } from '../data/mockData';

export const OrderQueue = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Ordered': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Sample Collected': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'In Processing': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'Stat': return 'text-rose-600 font-bold';
      case 'Urgent': return 'text-amber-600 font-bold';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Test Order Queue</h1>
          <p className="text-slate-500">Monitor and manage incoming laboratory test requests.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={18} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-hospital-600 text-white rounded-xl text-sm font-bold hover:bg-hospital-700 transition-colors shadow-lg shadow-hospital-200">
            Refresh Queue
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by UHID, Name or Test..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-hospital-500/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <span>Showing <b>{testOrders.length}</b> orders</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Order Details</th>
                <th className="px-6 py-4">Patient Info</th>
                <th className="px-6 py-4">Test Name</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {testOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">{order.id}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{order.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">{order.patientName}</p>
                    <p className="text-xs text-slate-500 font-medium">{order.patientId} • {order.dept}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-700">{order.test}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs uppercase tracking-tight ${getPriorityStyle(order.priority)}`}>
                      {order.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`status-badge border ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-hospital-600 hover:bg-hospital-50 rounded-lg transition-all" title="View Details">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-hospital-600 hover:bg-hospital-50 rounded-lg transition-all" title="Register">
                        <FileCheck size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
           <button className="text-sm font-bold text-slate-500 hover:text-slate-700 disabled:opacity-50">Previous</button>
           <div className="flex gap-1">
             {[1, 2, 3].map(n => (
               <button key={n} className={`w-8 h-8 rounded-lg text-sm font-bold transition-all ${n === 1 ? 'bg-hospital-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>{n}</button>
             ))}
           </div>
           <button className="text-sm font-bold text-slate-500 hover:text-slate-700">Next</button>
        </div>
      </div>
    </div>
  );
};
