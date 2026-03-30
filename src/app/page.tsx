'use client';

import { useState } from 'react';
import { PrescriptionForm } from './components/PrescriptionForm';
import { patients } from './mockData';

export default function Home() {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  
  const selectedPatient = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : null;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            VitaScript
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Modern e-Prescription System with AI-powered Autocomplete
          </p>
        </div>

        {!selectedPatient ? (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {patients.map((patient) => (
                  <li key={patient.id}>
                    <button
                      onClick={() => setSelectedPatientId(patient.id)}
                      className="block hover:bg-gray-50 w-full text-left px-6 py-4"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-medium text-indigo-600 truncate">
                            {patient.name}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            ID: {patient.id} • DOB: {patient.dob} • {patient.age} years old
                          </p>
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Select Patient
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {patient.gender}
                          </p>
                          <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                            Medical History: {patient.medicalHistory.join(', ')}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Prescription for {selectedPatient.name}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedPatientId(null)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Back to Patient List
              </button>
            </div>
            
            <PrescriptionForm patient={selectedPatient} />
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-gray-500">
            This is a demo application. The OpenAI API key must be configured in environment variables.
          </p>
        </div>
      </div>
    </main>
  );
}
