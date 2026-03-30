'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { AutocompleteTextarea } from './AutocompleteTextarea';
import { Patient } from '../mockData';

interface PrescriptionFormProps {
  patient: Patient;
}

interface PrescriptionData {
  patientId: string;
  diagnosis: string;
  medication: string;
  dosage: string;
  instructions: string;
  notes: string;
}

export function PrescriptionForm({ patient }: PrescriptionFormProps) {
  const [prescriptionCreated, setPrescriptionCreated] = useState(false);
  const [submittedData, setSubmittedData] = useState<PrescriptionData | null>(null);

  const { control, handleSubmit, reset, setValue, formState: { errors } } = useForm<PrescriptionData>({
    defaultValues: {
      patientId: patient.id,
      diagnosis: '',
      medication: '',
      dosage: '',
      instructions: '',
      notes: '',
    }
  });

  const onSubmit = (data: PrescriptionData) => {
    console.log('Prescription submitted:', data);
    setSubmittedData(data);
    setPrescriptionCreated(true);
    // In a real application, we would send this to the backend
  };

  const startNewPrescription = () => {
    reset();
    setPrescriptionCreated(false);
    setSubmittedData(null);
  };

  // Create context for the autocomplete suggestions
  const diagnosisContext = `
    Patient information: 
    Name: ${patient.name}, 
    Age: ${patient.age}, 
    Gender: ${patient.gender}, 
    Medical History: ${patient.medicalHistory.join(', ')}, 
    Current Medications: ${patient.currentMedications.join(', ')},
    Allergies: ${patient.allergies.join(', ')}
  `;

  const medicationContext = `
    Patient information: 
    Name: ${patient.name}, 
    Age: ${patient.age}, 
    Gender: ${patient.gender}, 
    Medical History: ${patient.medicalHistory.join(', ')}, 
    Current Medications: ${patient.currentMedications.join(', ')},
    Allergies: ${patient.allergies.join(', ')}
    Selected Diagnosis: ${control._formValues.diagnosis}
  `;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      {prescriptionCreated ? (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <h3 className="text-lg font-medium text-green-800">Prescription Created</h3>
            <p className="text-green-700">Prescription has been successfully created for {patient.name}.</p>
          </div>
          
          {submittedData && (
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <h4 className="font-medium text-gray-700 mb-2">Prescription Details</h4>
              <dl className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Diagnosis</dt>
                  <dd className="mt-1 text-sm text-gray-900">{submittedData.diagnosis}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Medication</dt>
                  <dd className="mt-1 text-sm text-gray-900">{submittedData.medication}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Dosage</dt>
                  <dd className="mt-1 text-sm text-gray-900">{submittedData.dosage}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Instructions</dt>
                  <dd className="mt-1 text-sm text-gray-900">{submittedData.instructions}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Notes</dt>
                  <dd className="mt-1 text-sm text-gray-900">{submittedData.notes}</dd>
                </div>
              </dl>
            </div>
          )}
          
          <div className="flex justify-end">
            <button
              type="button"
              onClick={startNewPrescription}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create New Prescription
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6">
            <h2 className="text-lg font-medium text-blue-800">
              New Prescription for {patient.name}
            </h2>
            <p className="text-blue-700 text-sm mt-1">
              Patient ID: {patient.id} • DOB: {patient.dob} • Age: {patient.age}
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <Controller
                name="diagnosis"
                control={control}
                rules={{ required: 'Diagnosis is required' }}
                render={({ field: { onChange, value, ...restField } }) => (
                  <AutocompleteTextarea
                    label="Diagnosis"
                    placeholder="Enter diagnosis..."
                    context={diagnosisContext}
                    onChange={(newValue) => {
                      onChange(newValue);
                      setValue('diagnosis', newValue);
                    }}
                    {...restField}
                  />
                )}
              />
              {errors.diagnosis && (
                <p className="mt-1 text-sm text-red-600">{errors.diagnosis.message}</p>
              )}
            </div>
            
            <div>
              <Controller
                name="medication"
                control={control}
                rules={{ required: 'Medication is required' }}
                render={({ field: { onChange, value, ...restField } }) => (
                  <AutocompleteTextarea
                    label="Medication"
                    placeholder="Enter medication..."
                    context={medicationContext}
                    onChange={(newValue) => {
                      onChange(newValue);
                      setValue('medication', newValue);
                    }}
                    {...restField}
                  />
                )}
              />
              {errors.medication && (
                <p className="mt-1 text-sm text-red-600">{errors.medication.message}</p>
              )}
            </div>
            
            <div>
              <Controller
                name="dosage"
                control={control}
                rules={{ required: 'Dosage is required' }}
                render={({ field: { onChange, value, ...restField } }) => (
                  <AutocompleteTextarea
                    label="Dosage"
                    placeholder="Enter dosage..."
                    context={`${medicationContext}, Selected Medication: ${control._formValues.medication}`}
                    rows={3}
                    onChange={(newValue) => {
                      onChange(newValue);
                      setValue('dosage', newValue);
                    }}
                    {...restField}
                  />
                )}
              />
              {errors.dosage && (
                <p className="mt-1 text-sm text-red-600">{errors.dosage.message}</p>
              )}
            </div>
            
            <div className="md:col-span-2">
              <Controller
                name="instructions"
                control={control}
                rules={{ required: 'Instructions are required' }}
                render={({ field: { onChange, value, ...restField } }) => (
                  <AutocompleteTextarea
                    label="Instructions"
                    placeholder="Enter instructions..."
                    context={`${medicationContext}, Selected Medication: ${control._formValues.medication}, Selected Dosage: ${control._formValues.dosage}`}
                    onChange={(newValue) => {
                      onChange(newValue);
                      setValue('instructions', newValue);
                    }}
                    {...restField}
                  />
                )}
              />
              {errors.instructions && (
                <p className="mt-1 text-sm text-red-600">{errors.instructions.message}</p>
              )}
            </div>
            
            <div className="md:col-span-2">
              <Controller
                name="notes"
                control={control}
                render={({ field: { onChange, value, ...restField } }) => (
                  <AutocompleteTextarea
                    label="Notes (Optional)"
                    placeholder="Enter any additional notes..."
                    context={`${medicationContext}, Selected Medication: ${control._formValues.medication}, Selected Dosage: ${control._formValues.dosage}`}
                    onChange={(newValue) => {
                      onChange(newValue);
                      setValue('notes', newValue);
                    }}
                    {...restField}
                  />
                )}
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create Prescription
            </button>
          </div>
        </form>
      )}
    </div>
  );
} 