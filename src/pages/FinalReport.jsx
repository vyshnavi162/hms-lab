import React from 'react';
import { 
  Printer, 
  Download, 
  Share2, 
  Mail, 
  ShieldCheck, 
  QrCode, 
  ChevronLeft,
  Hospital
} from 'lucide-react';

export const FinalReport = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto transition-colors duration-300">
      <div className="flex items-center justify-between no-print">
        <button className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-sm hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
          <ChevronLeft size={18} />
          Back to Approval Queue
        </button>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm">
            <Share2 size={18} />
            Share
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm">
            <Download size={18} />
            Download
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 dark:shadow-brand-950/40">
            <Printer size={18} />
            Print Report
          </button>
        </div>
      </div>

      {/* Report Container */}
      <div className="bg-white dark:bg-black shadow-2xl dark:shadow-none rounded-sm border border-slate-100 dark:border-white/10 overflow-hidden min-h-[1000px] flex flex-col transition-all duration-300">
        {/* Header */}
        <div className="p-10 border-b-2 border-brand-600 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white">
              <Hospital size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tighter uppercase">MEDILAB <span className="text-brand-600 font-normal">HOSPITALS</span></h2>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">Multi-Speciality Laboratory Services</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight">Laboratory Report</p>
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1">Accredited by NABL / ISO 15189</p>
          </div>
        </div>

        {/* Patient Details Bar */}
        <div className="p-8 bg-slate-50 dark:bg-white/5 grid grid-cols-4 gap-8 transition-colors">
           <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Patient Name</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">John Doe</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">45 Years / Male</p>
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">UHID / Patient ID</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">UHID-1001</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Barcode: 5542100</p>
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Referring Dr.</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Dr. Smith, MD</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cardiology Dept.</p>
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Date / Time</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">12 May 2026</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">11:45 AM (Finalized)</p>
           </div>
        </div>

        {/* Report Content */}
        <div className="p-10 flex-1">
          <div className="mb-10 text-center">
             <h3 className="inline-block px-8 py-2 bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 font-black text-sm uppercase tracking-[0.2em] rounded-full">Hematology Report</h3>
          </div>

          <table className="w-full">
            <thead className="border-b-2 border-slate-200 dark:border-white/10">
              <tr>
                <th className="py-4 text-left text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Test Parameter</th>
                <th className="py-4 text-center text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Result</th>
                <th className="py-4 text-center text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Units</th>
                <th className="py-4 text-right text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Biological Ref. Range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {[
                { name: 'Hemoglobin', res: '14.2', unit: 'g/dL', range: '13.5 - 17.5', bold: true },
                { name: 'Total WBC Count', res: '11,500', unit: 'cells/cu.mm', range: '4,000 - 11,000', high: true },
                { name: 'Red Blood Cell Count', res: '4.8', unit: 'mill/cu.mm', range: '4.5 - 5.5' },
                { name: 'PCV (HCT)', res: '42.1', unit: '%', range: '40.0 - 50.0' },
                { name: 'MCV', res: '88.0', unit: 'fL', range: '80.0 - 94.0' },
                { name: 'MCH', res: '29.5', unit: 'pg', range: '27.0 - 32.0' },
                { name: 'Platelet Count', res: '2,50,000', unit: 'cells/cu.mm', range: '1,50,000 - 4,50,000' },
              ].map((row, i) => (
                <tr key={i} className="group">
                  <td className="py-4 text-sm font-bold text-slate-700 dark:text-slate-300">{row.name}</td>
                  <td className={`py-4 text-center text-sm font-black ${row.high ? 'text-rose-600 dark:text-rose-400 underline decoration-2' : 'text-slate-900 dark:text-slate-100'}`}>
                    {row.res}
                  </td>
                  <td className="py-4 text-center text-xs font-bold text-slate-500 dark:text-slate-500 uppercase">{row.unit}</td>
                  <td className="py-4 text-right text-xs font-medium text-slate-500 dark:text-slate-500 italic">{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-12 p-6 bg-slate-50 dark:bg-white/5 rounded-xl border border-dashed border-slate-200 dark:border-white/10">
             <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Technician Observations</p>
             <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed italic">
                Slightly elevated Total WBC Count (Leukocytosis) observed. Peripheral blood smear shows normocytic normochromic RBCs. 
                Clinical correlation suggested.
             </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-10 bg-slate-50 dark:bg-white/5 border-t border-slate-100 dark:border-white/10 flex justify-between items-end transition-colors">
           <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-20 h-20 bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl flex items-center justify-center p-2">
                    <QrCode size={48} className="text-slate-800 dark:text-slate-200" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight">Scan to Verify Report</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-1 max-w-[150px]">This is a digitally signed report and does not require a physical signature.</p>
                 </div>
              </div>
              <p className="text-[9px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">Report ID: ML-2026-99410-B4</p>
           </div>
           
           <div className="flex gap-12">
              <div className="text-center">
                 <div className="h-12 flex items-end justify-center mb-2">
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 italic">Digitally Signed</p>
                 </div>
                 <p className="text-xs font-black text-slate-800 dark:text-slate-200">Dr. Sarah Wilson, MD</p>
                 <p className="text-[9px] font-bold text-slate-500 dark:text-slate-600 uppercase">Chief Pathologist</p>
              </div>
              <div className="text-center">
                 <div className="h-12 flex items-end justify-center mb-2">
                    <ShieldCheck size={32} className="text-brand-600 opacity-20" />
                 </div>
                 <p className="text-xs font-black text-slate-800 dark:text-slate-200">Dr. John Doe</p>
                 <p className="text-[9px] font-bold text-slate-500 dark:text-slate-600 uppercase">Lab Director</p>
              </div>
           </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-slate-400 dark:text-slate-600 text-[10px] font-bold uppercase tracking-widest pb-12">
         <ShieldCheck size={14} />
         <span>Secure Hospital Information Management System • End of Report</span>
      </div>
    </div>
  );
};
