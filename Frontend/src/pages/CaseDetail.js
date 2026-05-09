import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Plus, FileText, Download, Edit3, Image, Video, File, Eye } from 'lucide-react';
import { casesAPI, evidenceAPI } from '../services/api';
import { formatDate, getStatusColor, CASE_STATUS } from '../utils/helpers';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import { toast } from 'react-toastify';

const CaseDetail = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  
  const [showAddEntryModal, setShowAddEntryModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  // Fetch case details
  const { data: caseData, isLoading } = useQuery(
    ['case', id],
    () => casesAPI.getById(id).then(res => res.data)
  );

  // Fetch case entries
  const { data: entries, isLoading: entriesLoading } = useQuery(
    ['case-entries', id],
    () => casesAPI.getEntries(id).then(res => res.data)
  );

  // Fetch evidence for this case
  const { data: evidence } = useQuery(
    ['case-evidence', id],
    () => evidenceAPI.getByCase(id).then(res => res.data)
  );

  // Add entry mutation
  const addEntryMutation = useMutation(
    (entryData) => casesAPI.addEntry(id, entryData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['case-entries', id]);
        setShowAddEntryModal(false);
        toast.success('Case entry added successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to add entry');
      }
    }
  );

  // Update status mutation
  const updateStatusMutation = useMutation(
    (statusData) => casesAPI.updateStatus(id, statusData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['case', id]);
        setShowStatusModal(false);
        toast.success('Case status updated successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to update status');
      }
    }
  );

  // Add evidence mutation
  const addEvidenceMutation = useMutation(evidenceAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries(['case-evidence', id]);
      setShowEvidenceModal(false);
      toast.success('Evidence added successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to add evidence');
    }
  });

  const handleAddEntry = async (data) => {
    await addEntryMutation.mutateAsync(data);
  };

  const handleUpdateStatus = async (data) => {
    await updateStatusMutation.mutateAsync(data);
  };

  const handleAddEvidence = async (data) => {
    const evidenceData = {
      ...data,
      caseId: id
    };
    await addEvidenceMutation.mutateAsync(evidenceData);
  };

  const generateReport = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api'}/reports/case/${id}/pdf`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate PDF report');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `case-report-${caseData?.caseNumber || 'unknown'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('PDF report generated successfully!');
    } catch (error) {
      console.error('Error generating PDF report:', error);
      toast.error(error.message || 'Failed to generate PDF report');
    }
  };

  // Get all images from evidence for this case
  const getAllEvidenceImages = () => {
    if (!evidence) return [];
    
    const allImages = [];
    evidence.forEach(evidenceItem => {
      if (evidenceItem.photographs && evidenceItem.photographs.length > 0) {
        evidenceItem.photographs.forEach(photo => {
          allImages.push({
            ...photo,
            evidenceId: evidenceItem.evidenceId,
            evidenceDescription: evidenceItem.description
          });
        });
      }
    });
    return allImages;
  };

  const evidenceImages = getAllEvidenceImages();

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/cases"
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {caseData?.caseNumber}
            </h1>
            <p className="text-gray-600">FIR: {caseData?.firNumber}</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAddEntryModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Add Entry
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Case Details and Entries */}
        <div className="lg:col-span-2 space-y-6">
          {/* Case Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Case Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Crime Type</label>
                <p className="text-sm text-gray-900">{caseData?.crimeType}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">IPC Sections</label>
                <p className="text-sm text-gray-900">{caseData?.ipcSections?.join(', ')}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(caseData?.currentStatus)}`}>
                  {caseData?.currentStatus}
                </span>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Date of Incident</label>
                <p className="text-sm text-gray-900">{formatDate(caseData?.dateOfIncident)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Place of Occurrence</label>
                <p className="text-sm text-gray-900">{caseData?.placeOfOccurrence}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Date Filed</label>
                <p className="text-sm text-gray-900">{formatDate(caseData?.dateOfFiling)}</p>
              </div>
              {caseData?.complainant?.name && (
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Complainant</label>
                  <p className="text-sm text-gray-900">
                    {caseData.complainant.name} - {caseData.complainant.contact} - {caseData.complainant.address}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Evidence Images Section */}
          {evidenceImages.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Evidence Images</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {evidenceImages.slice(0, 8).map((image, index) => (
                  <div 
                    key={image._id || index} 
                    className="relative group cursor-pointer"
                    onClick={() => {
                      setSelectedImage(image);
                      setShowImageModal(true);
                    }}
                  >
                    <img
                      src={image.cloudinaryUrl}
                      alt={image.description || `Evidence image ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all rounded-lg flex items-center justify-center">
                      <Eye size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
                {evidenceImages.length > 8 && (
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
                    onClick={() => setShowEvidenceModal(true)}
                  >
                    <div className="text-center p-4">
                      <Plus size={24} className="text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">View All</p>
                      <p className="text-xs text-gray-500">+{evidenceImages.length - 8} more</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  {evidenceImages.length} evidence images from {evidence?.length || 0} evidence items
                </p>
                <Link
                  to="/evidence"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Manage Evidence →
                </Link>
              </div>
            </div>
          )}

          {/* Case Diary Entries */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Case Diary Entries</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {entriesLoading ? (
                <div className="px-6 py-8 text-center">
                  <LoadingSpinner size="sm" />
                </div>
              ) : (
                <>
                  {entries?.map((entry) => (
                    <div key={entry._id} className="px-6 py-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                              {entry.entryType}
                            </span>
                            <h3 className="text-sm font-medium text-gray-900">{entry.title}</h3>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{entry.description}</p>
                          {entry.witnesses?.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-medium text-gray-700">Witnesses:</p>
                              {entry.witnesses.map((witness, index) => (
                                <p key={index} className="text-xs text-gray-600">
                                  {witness.name} - {witness.statement}
                                </p>
                              ))}
                            </div>
                          )}
                          {entry.seizedItems?.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-medium text-gray-700">Seized Items:</p>
                              {entry.seizedItems.map((item, index) => (
                                <p key={index} className="text-xs text-gray-600">
                                  {item.description} - {item.quantity} {item.unit}
                                </p>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <span>By: {entry.ioName}</span>
                            <span className="mx-2">•</span>
                            <span>Activity Date: {formatDate(entry.dateOfActivity)}</span>
                            <span className="mx-2">•</span>
                            <span>Added: {formatDate(entry.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {(!entries || entries.length === 0) && (
                    <div className="px-6 py-8 text-center">
                      <FileText size={32} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-500">No diary entries yet</p>
                      <button
                        onClick={() => setShowAddEntryModal(true)}
                        className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Add first entry
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* IO Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Investigating Officer</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-900">{caseData?.ioOfficer?.name}</p>
              <p className="text-sm text-gray-600">Badge: {caseData?.ioOfficer?.badgeNumber}</p>
              <p className="text-sm text-gray-600">Station: {caseData?.policeStation}</p>
              <p className="text-sm text-gray-600">District: {caseData?.district}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setShowStatusModal(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center"
              >
                <Edit3 size={16} className="mr-2" />
                Update Status
              </button>
              <button 
                onClick={() => setShowEvidenceModal(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center"
              >
                <Plus size={16} className="mr-2" />
                Add Evidence
              </button>
              <button 
                onClick={generateReport}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center"
              >
                <Download size={16} className="mr-2" />
                Generate Report
              </button>
            </div>
          </div>

          {/* Evidence Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Evidence Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Evidence Items:</span>
                <span className="font-medium">{evidence?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Images:</span>
                <span className="font-medium">{evidenceImages.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Videos:</span>
                <span className="font-medium">
                  {evidence?.reduce((count, item) => count + (item.videos?.length || 0), 0) || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Documents:</span>
                <span className="font-medium">
                  {evidence?.reduce((count, item) => count + (item.documents?.length || 0), 0) || 0}
                </span>
              </div>
              
              {evidence?.slice(0, 3).map((item) => (
                <div key={item._id} className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
                  <p className="font-medium">{item.evidenceId}</p>
                  <p className="truncate">{item.description}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    {item.photographs?.length > 0 && (
                      <span className="flex items-center">
                        <Image size={10} className="mr-1 text-green-600" />
                        {item.photographs.length}
                      </span>
                    )}
                    {item.videos?.length > 0 && (
                      <span className="flex items-center">
                        <Video size={10} className="mr-1 text-red-600" />
                        {item.videos.length}
                      </span>
                    )}
                    {item.documents?.length > 0 && (
                      <span className="flex items-center">
                        <File size={10} className="mr-1 text-blue-600" />
                        {item.documents.length}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {evidence?.length > 3 && (
                <p className="text-xs text-gray-500 text-center">
                  +{evidence.length - 3} more items
                </p>
              )}
              {(!evidence || evidence.length === 0) && (
                <p className="text-sm text-gray-500 text-center py-2">
                  No evidence added yet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Entry Modal */}
      <AddEntryModal
        isOpen={showAddEntryModal}
        onClose={() => setShowAddEntryModal(false)}
        onSubmit={handleAddEntry}
        loading={addEntryMutation.isLoading}
      />

      {/* Update Status Modal */}
      <UpdateStatusModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onSubmit={handleUpdateStatus}
        loading={updateStatusMutation.isLoading}
        currentStatus={caseData?.currentStatus}
      />

      {/* Add Evidence Modal */}
      <AddEvidenceModal
        isOpen={showEvidenceModal}
        onClose={() => setShowEvidenceModal(false)}
        onSubmit={handleAddEvidence}
        loading={addEvidenceMutation.isLoading}
        caseNumber={caseData?.caseNumber}
      />

      {/* Image Preview Modal */}
      {selectedImage && (
        <Modal 
          isOpen={showImageModal} 
          onClose={() => setShowImageModal(false)}
          title="Evidence Image"
          size="lg"
        >
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg flex justify-center">
              <img
                src={selectedImage.cloudinaryUrl}
                alt={selectedImage.description || 'Evidence image'}
                className="max-w-full h-auto max-h-96 object-contain rounded"
              />
            </div>
            
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>Evidence ID:</strong> {selectedImage.evidenceId}</p>
              <p><strong>Evidence Description:</strong> {selectedImage.evidenceDescription}</p>
              <p><strong>Image Description:</strong> {selectedImage.description}</p>
              <p><strong>Size:</strong> {(selectedImage.size / (1024 * 1024)).toFixed(2)}MB</p>
              <p><strong>Uploaded:</strong> {formatDate(selectedImage.uploadedAt)}</p>
            </div>

            <div className="flex justify-between pt-4 border-t">
              <a
                href={selectedImage.cloudinaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
              >
                <Download size={16} className="mr-2" />
                Download Image
              </a>
              <Link
                to="/evidence"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-md hover:bg-green-100"
              >
                <Eye size={16} className="mr-2" />
                View All Evidence
              </Link>
              <button
                onClick={() => setShowImageModal(false)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// Add Entry Modal Component
const AddEntryModal = ({ isOpen, onClose, onSubmit, loading }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handleFormSubmit = (data) => {
    const entryData = {
      ...data,
      dateOfActivity: new Date(data.dateOfActivity).toISOString()
    };
    onSubmit(entryData);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add Case Diary Entry" size="lg">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Entry Type *
            </label>
            <select
              {...register('entryType', { required: 'Entry type is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Type</option>
              <option value="Investigation">Investigation</option>
              <option value="Witness Statement">Witness Statement</option>
              <option value="Seizure">Seizure</option>
              <option value="Evidence">Evidence</option>
              <option value="General">General</option>
            </select>
            {errors.entryType && (
              <p className="mt-1 text-sm text-red-600">{errors.entryType.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date of Activity *
            </label>
            <input
              type="date"
              {...register('dateOfActivity', { required: 'Date is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.dateOfActivity && (
              <p className="mt-1 text-sm text-red-600">{errors.dateOfActivity.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              {...register('title', { required: 'Title is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Brief title for this entry"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Detailed description of the activity..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              {...register('location')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Location of activity"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Next Hearing Date
            </label>
            <input
              type="date"
              {...register('nextHearingDate')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Entry'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// Update Status Modal Component
const UpdateStatusModal = ({ isOpen, onClose, onSubmit, loading, currentStatus }) => {
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      status: currentStatus
    }
  });

  const chargesheetFiled = watch('chargesheetFiled');

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Case Status" size="md">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Case Status *
          </label>
          <select
            {...register('status', { required: 'Status is required' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            {Object.values(CASE_STATUS).map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('chargesheetFiled')}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Chargesheet Filed</span>
          </label>
        </div>

        {chargesheetFiled && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Chargesheet Date
            </label>
            <input
              type="date"
              {...register('chargesheetDate')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )}

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Status'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// Add Evidence Modal Component
const AddEvidenceModal = ({ isOpen, onClose, onSubmit, loading, caseNumber }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handleFormSubmit = (data) => {
    const evidenceData = {
      ...data,
      seizedDate: new Date(data.seizedDate).toISOString()
    };
    onSubmit(evidenceData);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add Evidence" size="lg">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="bg-blue-50 p-3 rounded-md">
          <p className="text-sm text-blue-700">
            Adding evidence for case: <strong>{caseNumber}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Evidence Type *
            </label>
            <select
              {...register('type', { required: 'Evidence type is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Type</option>
              <option value="Document">Document</option>
              <option value="Weapon">Weapon</option>
              <option value="Electronic">Electronic</option>
              <option value="Clothing">Clothing</option>
              <option value="Drugs">Drugs</option>
              <option value="Other">Other</option>
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Seized Date *
            </label>
            <input
              type="date"
              {...register('seizedDate', { required: 'Seized date is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.seizedDate && (
              <p className="mt-1 text-sm text-red-600">{errors.seizedDate.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Detailed description of the evidence..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Seized From
            </label>
            <input
              type="text"
              {...register('seizedFrom')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Person or location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Location *
            </label>
            <input
              type="text"
              {...register('currentLocation', { required: 'Current location is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Evidence room location"
            />
            {errors.currentLocation && (
              <p className="mt-1 text-sm text-red-600">{errors.currentLocation.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Evidence'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CaseDetail;