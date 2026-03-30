export type Patient = {
  id: string;
  name: string;
  age: number;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  allergies: string[];
  medicalHistory: string[];
  currentMedications: string[];
};

export type Medication = {
  id: string;
  name: string;
  dosages: string[];
  forms: string[];
  commonInstructions: string[];
  contraindications: string[];
  sideEffects: string[];
};

export type Diagnosis = {
  id: string;
  name: string;
  icd10Code: string;
  commonSymptoms: string[];
  commonTreatments: string[];
};

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'John Smith',
    age: 45,
    dob: '1979-05-15',
    gender: 'Male',
    allergies: ['Penicillin', 'Peanuts'],
    medicalHistory: ['Hypertension', 'Type 2 Diabetes', 'Appendectomy (2010)'],
    currentMedications: ['Lisinopril 20mg daily', 'Metformin 500mg twice daily']
  },
  {
    id: 'P002',
    name: 'Sarah Johnson',
    age: 32,
    dob: '1992-09-23',
    gender: 'Female',
    allergies: ['Sulfa drugs'],
    medicalHistory: ['Asthma', 'Anxiety'],
    currentMedications: ['Albuterol inhaler as needed', 'Sertraline 50mg daily']
  },
  {
    id: 'P003',
    name: 'Robert Chen',
    age: 67,
    dob: '1957-02-10',
    gender: 'Male',
    allergies: ['Codeine', 'Shellfish'],
    medicalHistory: ['Coronary artery disease', 'GERD', 'Hyperlipidemia'],
    currentMedications: ['Atorvastatin 40mg daily', 'Aspirin 81mg daily', 'Omeprazole 20mg daily']
  }
];

export const medications: Medication[] = [
  {
    id: 'M001',
    name: 'Amoxicillin',
    dosages: ['250mg', '500mg', '875mg'],
    forms: ['Capsule', 'Tablet', 'Suspension'],
    commonInstructions: [
      'Take one capsule by mouth three times daily for 10 days',
      'Take one tablet by mouth twice daily for 7 days',
      'Take one tablespoon by mouth every 12 hours until finished'
    ],
    contraindications: ['History of allergic reaction to penicillin antibiotics'],
    sideEffects: ['Diarrhea', 'Nausea', 'Rash']
  },
  {
    id: 'M002',
    name: 'Lisinopril',
    dosages: ['5mg', '10mg', '20mg', '40mg'],
    forms: ['Tablet'],
    commonInstructions: [
      'Take one tablet by mouth daily',
      'Take one tablet by mouth every morning'
    ],
    contraindications: ['Pregnancy', 'History of angioedema'],
    sideEffects: ['Dry cough', 'Dizziness', 'Headache']
  },
  {
    id: 'M003',
    name: 'Metformin',
    dosages: ['500mg', '850mg', '1000mg'],
    forms: ['Tablet', 'Extended-release tablet'],
    commonInstructions: [
      'Take one tablet by mouth twice daily with meals',
      'Take one tablet by mouth with dinner',
      'Take one extended-release tablet by mouth once daily with the evening meal'
    ],
    contraindications: ['Kidney disease', 'Acute heart failure'],
    sideEffects: ['Nausea', 'Diarrhea', 'Abdominal discomfort', 'Metallic taste']
  }
];

export const diagnoses: Diagnosis[] = [
  {
    id: 'D001',
    name: 'Hypertension',
    icd10Code: 'I10',
    commonSymptoms: ['Headache', 'Shortness of breath', 'Dizziness'],
    commonTreatments: ['ACE inhibitors', 'Diuretics', 'Beta blockers']
  },
  {
    id: 'D002',
    name: 'Type 2 Diabetes Mellitus',
    icd10Code: 'E11.9',
    commonSymptoms: ['Frequent urination', 'Increased thirst', 'Unexplained weight loss'],
    commonTreatments: ['Metformin', 'SGLT2 inhibitors', 'GLP-1 receptor agonists']
  },
  {
    id: 'D003',
    name: 'Acute Bronchitis',
    icd10Code: 'J20.9',
    commonSymptoms: ['Cough', 'Chest discomfort', 'Fever', 'Fatigue'],
    commonTreatments: ['Rest', 'Hydration', 'Bronchodilators']
  }
]; 