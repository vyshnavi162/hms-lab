export const patients = [
  { id: 'UHID-1001', name: 'John Doe', age: 45, gender: 'Male', mobile: '9876543210', department: 'Cardiology', doctor: 'Dr. Smith', category: 'General', insurance: 'Approved' },
  { id: 'UHID-1002', name: 'Jane Roe', age: 32, gender: 'Female', mobile: '9876543211', department: 'General Medicine', doctor: 'Dr. Johnson', category: 'Insurance', insurance: 'Pending' },
  { id: 'UHID-1003', name: 'Robert Brown', age: 58, gender: 'Male', mobile: '9876543212', department: 'Neurology', doctor: 'Dr. Williams', category: 'Corporate', insurance: 'Approved' },
  { id: 'UHID-1004', name: 'Alice Smith', age: 24, gender: 'Female', mobile: '9876543213', department: 'OPD', doctor: 'Dr. Lee', category: 'General', insurance: 'N/A' },
];

export const testOrders = [
  { 
    id: 'ORD-5001', 
    patientId: 'UHID-1001', 
    patientName: 'John Doe', 
    doctor: 'Dr. Smith', 
    dept: 'Hematology', 
    test: 'Complete Blood Count (CBC)', 
    priority: 'Urgent', 
    date: '2026-05-13 08:30 AM', 
    status: 'Ordered',
    billingStatus: 'Unpaid',
    patientCategory: 'General',
    insuranceStatus: 'N/A',
    sampleType: 'Blood'
  },
  { 
    id: 'ORD-5002', 
    patientId: 'UHID-1002', 
    patientName: 'Jane Roe', 
    doctor: 'Dr. Johnson', 
    dept: 'Biochemistry', 
    test: 'Lipid Profile', 
    priority: 'Routine', 
    date: '2026-05-13 09:15 AM', 
    status: 'Sample Collected',
    billingStatus: 'Pending Approval',
    patientCategory: 'Insurance',
    insuranceStatus: 'Pending',
    sampleType: 'Blood',
    sampleId: 'SAM-1002',
    collectionTime: '2026-05-13 09:45 AM'
  },
  { 
    id: 'ORD-5003', 
    patientId: 'UHID-1003', 
    patientName: 'Robert Brown', 
    doctor: 'Dr. Williams', 
    dept: 'Biochemistry', 
    test: 'Liver Function Test (LFT)', 
    priority: 'Stat', 
    date: '2026-05-13 07:45 AM', 
    status: 'In Processing',
    billingStatus: 'Paid',
    patientCategory: 'Corporate',
    insuranceStatus: 'Approved',
    sampleType: 'Blood',
    sampleId: 'SAM-1003',
    receivedTime: '2026-05-13 08:15 AM'
  },
  { 
    id: 'ORD-5004', 
    patientId: 'UHID-1004', 
    patientName: 'Alice Smith', 
    doctor: 'Dr. Lee', 
    dept: 'Microbiology', 
    test: 'Urine Culture', 
    priority: 'Routine', 
    date: '2026-05-13 10:00 AM', 
    status: 'Sample Transport',
    billingStatus: 'Paid',
    patientCategory: 'General',
    insuranceStatus: 'N/A',
    sampleType: 'Urine',
    sampleId: 'SAM-1004'
  },
  { 
    id: 'ORD-5005', 
    patientId: 'UHID-1001', 
    patientName: 'John Doe', 
    doctor: 'Dr. Smith', 
    dept: 'Hematology', 
    test: 'Peripheral Smear', 
    priority: 'Urgent', 
    date: '2026-05-13 10:30 AM', 
    status: 'Result Entered',
    billingStatus: 'Paid',
    sampleType: 'Blood',
    sampleId: 'SAM-1005'
  },
];

export const labDepartments = [
  { id: 'hem', name: 'Hematology', tests: ['CBC', 'ESR', 'Hemoglobin', 'Platelet Count', 'Peripheral Smear', 'Coagulation Tests'] },
  { id: 'bio', name: 'Biochemistry', tests: ['Blood Sugar', 'HbA1c', 'Creatinine', 'Urea', 'LFT', 'Lipid Profile', 'Electrolytes'] },
  { id: 'mic', name: 'Microbiology', tests: ['Urine Culture', 'Blood Culture', 'Sputum Culture', 'Gram Stain', 'Sensitivity Test'] },
  { id: 'pat', name: 'Pathology', tests: ['Biopsy', 'FNAC', 'Histopathology', 'Cytology'] },
  { id: 'imm', name: 'Immunology', tests: ['HIV Test', 'HBsAg', 'Dengue Test', 'COVID Test', 'ANA Profile'] },
  { id: 'mol', name: 'Molecular', tests: ['PCR', 'RT-PCR', 'Genetic Screening', 'DNA Sequencing'] },
];

export const workflowSteps = [
  { id: 1, name: 'Doctor Consultation', icon: 'UserCircle' },
  { id: 2, name: 'Test Ordered', icon: 'ClipboardList' },
  { id: 3, name: 'Billing & Approval', icon: 'CreditCard' },
  { id: 4, name: 'Sample Collection', icon: 'TestTube2' },
  { id: 5, name: 'Barcode Generation', icon: 'Barcode' },
  { id: 6, name: 'Sample Transport', icon: 'Truck' },
  { id: 7, name: 'Laboratory Processing', icon: 'RefreshCw' },
  { id: 8, name: 'Result Entry', icon: 'FileEdit' },
  { id: 9, name: 'Pathologist Verification', icon: 'Search' },
  { id: 10, name: 'Report Generation', icon: 'FileText' },
  { id: 11, name: 'Doctor Review', icon: 'Stethoscope' },
];

export const testResults = [
  { parameter: 'Hemoglobin', value: '14.2', unit: 'g/dL', range: '13.5 - 17.5', status: 'Normal' },
  { parameter: 'WBC Count', value: '18.5', unit: '10^3/µL', range: '4.5 - 11.0', status: 'High', critical: true },
  { parameter: 'Platelet Count', value: '250', unit: '10^3/µL', range: '150 - 450', status: 'Normal' },
  { parameter: 'Potassium', value: '6.2', unit: 'mmol/L', range: '3.5 - 5.1', status: 'High', critical: true },
];

