import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft } from 'lucide-react';
import { casesAPI } from '../services/api';
import { CRIME_TYPES, IPC_SECTIONS } from '../utils/constants';
import { toast } from 'react-toastify';

const NewCase = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log('Submitting case data:', data);
      
      // Format the data properly
      const caseData = {
        ...data,
        dateOfFiling: new Date().toISOString(), // Add current date as filing date
        dateOfIncident: new Date(data.dateOfIncident).toISOString(),
        ipcSections: Array.isArray(data.ipcSections) ? data.ipcSections : [data.ipcSections]
      };

      console.log('Formatted case data:', caseData);

      const response = await casesAPI.create(caseData);
      console.log('Case creation response:', response);
      
      toast.success('Case created successfully!');
      navigate('/cases');
    } catch (error) {
      console.error('Failed to create case:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.message || 'Failed to create case. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/cases')}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Register New Case</h1>
          <p className="text-gray-600">Create a new investigation case</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Case Number *
              </label>
              <input
                type="text"
                {...register('caseNumber', { required: 'Case number is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter case number"
              />
              {errors.caseNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.caseNumber.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                FIR Number *
              </label>
              <input
                type="text"
                {...register('firNumber', { required: 'FIR number is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter FIR number"
              />
              {errors.firNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.firNumber.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Crime Type *
              </label>
              <select
                {...register('crimeType', { required: 'Crime type is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select crime type</option>
                {CRIME_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.crimeType && (
                <p className="mt-1 text-sm text-red-600">{errors.crimeType.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                IPC Sections *
              </label>
              <select
                multiple
                {...register('ipcSections', { required: 'At least one IPC section is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 h-32"
              >
                {IPC_SECTIONS.map(section => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500">Hold Ctrl to select multiple sections</p>
              {errors.ipcSections && (
                <p className="mt-1 text-sm text-red-600">{errors.ipcSections.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Incident *
              </label>
              <input
                type="date"
                {...register('dateOfIncident', { required: 'Date of incident is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              {errors.dateOfIncident && (
                <p className="mt-1 text-sm text-red-600">{errors.dateOfIncident.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Place of Occurrence *
              </label>
              <input
                type="text"
                {...register('placeOfOccurrence', { required: 'Place of occurrence is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter location"
              />
              {errors.placeOfOccurrence && (
                <p className="mt-1 text-sm text-red-600">{errors.placeOfOccurrence.message}</p>
              )}
            </div>
          </div>

          {/* Complainant Details */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Complainant Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  {...register('complainant.name')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Complainant name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact
                </label>
                <input
                  type="text"
                  {...register('complainant.contact')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Contact number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  {...register('complainant.address')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Address"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/cases')}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating...' : 'Create Case'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCase;