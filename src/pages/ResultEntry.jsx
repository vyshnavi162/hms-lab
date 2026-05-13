import React, { useState } from 'react';
import { 
  FileEdit, 
  Save, 
  CheckCircle, 
  History, 
  AlertTriangle, 
  ChevronRight,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ResultEntry = () => {
  const [results, setResults] = useState([
    { param: 'Hemoglobin', value: '14.2', unit: 'g/dL', range: '13.5 - 17.5', status: 'Normal' },
    { param: 'RBC Count', value: '4.8', unit: 'mill/mm3', range: '4.5 - 5.5', status: 'Normal' },
    { param: 'WBC Count', value: '11.5', unit: '10^3/µL', range: '4.5 - 11.0', status: 'High' },
    { param: 'Platelets', value: '250', unit: '10^3/µL', range: '150 - 450', status: 'Normal' },
    { param: 'HCT', value: '42.1', unit: '%', range: '40.0 - 50.0', status: 'Normal' },
  ]);

  const handleValueChange = (index, newValue) => {
    const updatedResults = [...results];
    updatedResults[index].value = newValue;
    // Basic logic to determine high/low
    const range = updatedResults[index].range.split(' - ');
    const min = parseFloat(range[0]);
    const max = parseFloat(range[1]);
    const val = parseFloat(newValue);
    
    if (val < min) updatedResults[index].status = 'Low';
    else if (val > max) updatedResults[index].status = 'High';
    else updatedResults[index].status = 'Normal';
    
    setResults(updatedResults);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Result Entry</h1>
          <p className="text-slate-500">Input and validate test findings for patient samples.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Save size={18} />
            Save Draft
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-hospital-600 text-white rounded-xl font-bold hover:bg-hospital-700 transition-all shadow-lg shadow-hospital-200">
            <CheckCircle size={18} />
            Submit for Verification
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {/* Patient Header Section */}
        <div className="p-6 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center gap-x-12 gap-y-4">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-hospital-600 shadow-sm">
                 <FileEdit size={20} />
              </div>
              <div>
                 <p className="text-sm font-bold text-slate-800">Complete Blood Count (CBC)</p>
                 <p className="text-[11px] font-bold text-slate-500 uppercase">ACC-8842-2 • Hematology</p>
              </div>
           </div>
           
           <div className="flex flex-wrap gap-8">
              <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Patient</p>
                 <p className="text-sm font-bold text-slate-700">John Doe (45M)</p>
              </div>
              <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">UHID</p>
                 <p className="text-sm font-bold text-slate-700">UHID-1001</p>
              </div>
              <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Doctor</p>
                 <p className="text-sm font-bold text-slate-700">Dr. Smith</p>
              </div>
           </div>
        </div>

        {/* Results Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white text-slate-500 text-[11px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-5 border-b border-slate-100">Test Parameter</th>
                <th className="px-8 py-5 border-b border-slate-100">Result Value</th>
                <th className="px-8 py-5 border-b border-slate-100">Units</th>
                <th className="px-8 py-5 border-b border-slate-100">Reference Range</th>
                <th className="px-8 py-5 border-b border-slate-100">Status</th>
                <th className="px-8 py-5 border-b border-slate-100 text-right">Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((item, i) => (
                <tr key={item.param} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-4">
                    <p className="text-sm font-bold text-slate-800">{item.param}</p>
                  </td>
                  <td className="px-8 py-4">
                    <input 
                      type="text" 
                      value={item.value} 
                      onChange={(e) => handleValueChange(i, e.target.value)}
                      className={`w-24 px-3 py-1.5 rounded-lg border-2 font-bold text-sm focus:outline-none transition-all ${
                        item.status === 'High' ? 'border-rose-200 bg-rose-50 text-rose-700 focus:border-rose-500' : 
                        item.status === 'Low' ? 'border-amber-200 bg-amber-50 text-amber-700 focus:border-amber-500' :
                        'border-slate-100 bg-slate-50 text-slate-700 focus:border-hospital-500'
                      }`}
                    />
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-xs font-bold text-slate-500 uppercase">{item.unit}</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className="text-xs font-semibold text-slate-400 italic">{item.range}</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      item.status === 'High' ? 'bg-rose-100 text-rose-700' : 
                      item.status === 'Low' ? 'bg-amber-100 text-amber-700' : 
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    {item.status !== 'Normal' && (
                      <div className="flex items-center justify-end gap-2 text-rose-500">
                         <AlertTriangle size={16} />
                         <span className="text-[10px] font-bold uppercase">Abnormal</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-8 bg-slate-50/30 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                 <History size={16} className="text-hospital-600" />
                 Previous Results
              </h4>
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">12 Apr 2026</span>
                    <span className="text-slate-800 font-bold">Hb: 13.8 g/dL</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">05 Jan 2026</span>
                    <span className="text-slate-800 font-bold">Hb: 14.1 g/dL</span>
                 </div>
                 <button className="w-full pt-2 text-[10px] font-bold text-hospital-600 uppercase tracking-widest flex items-center justify-center gap-1">
                    View Trend Graph <ChevronRight size={12} />
                 </button>
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                 <Info size={16} className="text-hospital-600" />
                 Remarks & Observations
              </h4>
              <textarea 
                className="w-full h-24 p-4 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-hospital-500/20 focus:border-hospital-500 outline-none"
                placeholder="Enter any clinical observations or remarks..."
              ></textarea>
           </div>
        </div>
      </div>
    </div>
  );
};
