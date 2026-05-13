import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { OrderQueue } from './pages/OrderQueue';
import { LabRegistration } from './pages/LabRegistration';
import { SampleCollection } from './pages/SampleCollection';
import { SampleReceiving } from './pages/SampleReceiving';
import { ResultEntry } from './pages/ResultEntry';
import { FinalReport } from './pages/FinalReport';
import { BillingApproval } from './pages/BillingApproval';
import { DepartmentWorklist } from './pages/DepartmentWorklist';
import { VerificationApproval } from './pages/VerificationApproval';

// Skeleton for missing pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400 space-y-4">
    <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-white/10">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white">{title} Module</h2>
      <p className="mt-2 text-sm">This module is currently being finalized.</p>
    </div>
  </div>
);

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/order-queue" element={<OrderQueue />} />
        <Route path="/registration" element={<LabRegistration />} />
        <Route path="/billing" element={<BillingApproval />} />
        <Route path="/collection" element={<SampleCollection />} />
        <Route path="/receiving" element={<SampleReceiving />} />
        <Route path="/worklist" element={<DepartmentWorklist />} />
        <Route path="/result-entry" element={<ResultEntry />} />
        <Route path="/verification" element={<VerificationApproval />} />
        <Route path="/approval" element={<VerificationApproval />} />
        <Route path="/reports" element={<FinalReport />} />
        <Route path="/settings" element={<Placeholder title="Masters & Settings" />} />
      </Routes>
    </Layout>
  );
}

export default App;

