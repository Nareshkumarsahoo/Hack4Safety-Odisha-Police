import React, { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useForm } from 'react-hook-form';
import { Plus, Search, QrCode, Camera, MapPin, Upload, File, Video, Image, X, Download, Trash2, Eye, Play } from 'lucide-react';
import { evidenceAPI, casesAPI } from '../services/api';
import { formatDate, EVIDENCE_TYPES } from '../utils/helpers';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import { toast } from 'react-toastify';

const Evidence = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const [filters, setFilters] = useState({
    caseId: '',
    type: '',
    search: ''
  });

  const queryClient = useQueryClient();

  // Fetch evidence
  const { data: evidence, isLoading } = useQuery(
    ['evidence', filters],
    () => {
      if (filters.caseId) {
        return evidenceAPI.getByCase(filters.caseId).then(res => res.data);
      }
      return [];
    }
  );

  // Fetch cases for dropdown
  const { data: cases } = useQuery('cases-for-evidence', 
    () => casesAPI.getAll({ limit: 100 }).then(res => res.data.cases)
  );

  // Add evidence mutation
  const addEvidenceMutation = useMutation(evidenceAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries(['evidence']);
      setShowAddModal(false);
      toast.success('Evidence added successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to add evidence');
    }
  });

  // Upload file mutation
  const uploadFileMutation = useMutation(
    ({ evidenceId, formData }) => evidenceAPI.uploadFile(evidenceId, formData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['evidence']);
        setShowUploadModal(false);
        toast.success('File uploaded successfully!');
      },
      onError: (error) => {
        console.error('Upload error:', error);
        toast.error(error.response?.data?.message || 'Failed to upload file');
      }
    }
  );

  // Delete file mutation
  const deleteFileMutation = useMutation(
    ({ evidenceId, fileId }) => evidenceAPI.deleteFile(evidenceId, fileId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['evidence']);
        toast.success('File deleted successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to delete file');
      }
    }
  );

  const handleAddEvidence = async (data) => {
    const evidenceData = {
      ...data,
      seizedDate: new Date(data.seizedDate).toISOString()
    };
    await addEvidenceMutation.mutateAsync(evidenceData);
  };

  const handleFileUpload = async (evidenceId, file, description) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', description || `Uploaded ${file.name}`);
    
    await uploadFileMutation.mutateAsync({ evidenceId, formData });
  };

  const handleDeleteFile = async (evidenceId, fileId) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      await deleteFileMutation.mutateAsync({ evidenceId, fileId });
    }
  };

  const handleViewFiles = (evidence) => {
    setSelectedEvidence(evidence);
    setShowViewModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Evidence Management</h1>
          <p className="text-gray-600">Manage evidence and seized items with QR code tracking</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 mt-4 sm:mt-0"
        >
          <Plus size={20} className="mr-2" />
          Add Evidence
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Case
            </label>
            <select
              value={filters.caseId}
              onChange={(e) => setFilters(prev => ({ ...prev, caseId: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Cases</option>
              {cases?.map(caseItem => (
                <option key={caseItem._id} value={caseItem._id}>
                  {caseItem.caseNumber} - {caseItem.crimeType}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Evidence Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Types</option>
              {Object.values(EVIDENCE_TYPES).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search
            </label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search evidence..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({ caseId: '', type: '', search: '' })}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Evidence Grid */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {evidence?.map(item => (
            <EvidenceCard 
              key={item._id} 
              evidence={item} 
              onShowQR={(evidence) => {
                setSelectedEvidence(evidence);
                setShowQRModal(true);
              }}
              onUploadFile={(evidence) => {
                setSelectedEvidence(evidence);
                setShowUploadModal(true);
              }}
              onViewFiles={handleViewFiles}
              onDeleteFile={handleDeleteFile}
            />
          ))}
          
          {(!evidence || evidence.length === 0) && filters.caseId && (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Evidence Found</h3>
              <p className="text-gray-600 mb-4">
                No evidence has been added to this case yet.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus size={16} className="mr-2" />
                Add First Evidence
              </button>
            </div>
          )}

          {!filters.caseId && (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Case</h3>
              <p className="text-gray-600">
                Please select a case from the dropdown above to view evidence.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Add Evidence Modal */}
      <AddEvidenceModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddEvidence}
        loading={addEvidenceMutation.isLoading}
        cases={cases}
      />

      {/* File Upload Modal */}
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleFileUpload}
        loading={uploadFileMutation.isLoading}
        evidence={selectedEvidence}
      />

      {/* View Files Modal */}
      <ViewFilesModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        evidence={selectedEvidence}
        onDeleteFile={handleDeleteFile}
        deleting={deleteFileMutation.isLoading}
      />

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        evidence={selectedEvidence}
      />
    </div>
  );
};

// Enhanced Evidence Card Component with Image Thumbnails
const EvidenceCard = ({ evidence, onShowQR, onUploadFile, onViewFiles, onDeleteFile }) => {
  const totalFiles = (evidence.photographs?.length || 0) + 
                    (evidence.videos?.length || 0) + 
                    (evidence.documents?.length || 0);

  // Get first 3 images for thumbnail preview
  const previewImages = evidence.photographs?.slice(0, 3) || [];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-900">{evidence.description}</h3>
            <p className="text-sm text-gray-600 mt-1">ID: {evidence.evidenceId}</p>
            <p className="text-xs text-gray-500 mt-1">Case: {evidence.caseId?.caseNumber}</p>
          </div>
          <div className="flex space-x-1">
            {totalFiles > 0 && (
              <button
                onClick={() => onViewFiles(evidence)}
                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                title="View Files"
              >
                <Eye size={16} />
              </button>
            )}
            <button
              onClick={() => onUploadFile(evidence)}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
              title="Upload Files"
            >
              <Upload size={16} />
            </button>
            <button
              onClick={() => onShowQR(evidence)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
              title="QR Code"
            >
              <QrCode size={16} />
            </button>
          </div>
        </div>

        {/* Evidence Details */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Type:</span>
            <span className="font-medium">{evidence.type}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Seized On:</span>
            <span className="font-medium">{formatDate(evidence.seizedDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">From:</span>
            <span className="font-medium">{evidence.seizedFrom || 'N/A'}</span>
          </div>
          <div className="flex items-start justify-between">
            <span className="text-gray-600 flex items-center">
              <MapPin size={14} className="mr-1" />
              Location:
            </span>
            <span className="font-medium text-right">{evidence.currentLocation}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Condition:</span>
            <span className={`font-medium ${
              evidence.condition === 'Good' ? 'text-green-600' : 
              evidence.condition === 'Damaged' ? 'text-red-600' : 'text-yellow-600'
            }`}>
              {evidence.condition || 'Unknown'}
            </span>
          </div>
        </div>

        {/* Image Thumbnails Preview */}
        {previewImages.length > 0 && (
          <div className="mt-4 border-t pt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Image Previews:</p>
            <div className="flex space-x-2">
              {previewImages.map((image, index) => (
                <div 
                  key={image._id || index}
                  className="relative group cursor-pointer"
                  onClick={() => onViewFiles(evidence)}
                >
                  <img
                    src={image.cloudinaryUrl}
                    alt={`Preview ${index + 1}`}
                    className="w-16 h-16 object-cover rounded border border-gray-200 hover:border-blue-300 transition-colors"
                  />
                  {index === 2 && evidence.photographs.length > 3 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-medium">
                        +{evidence.photographs.length - 3}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* File Attachments Summary */}
        {totalFiles > 0 && (
          <div className={`mt-4 ${previewImages.length > 0 ? 'border-t pt-4' : ''}`}>
            <p className="text-sm font-medium text-gray-700 mb-2">Attachments:</p>
            <div className="space-y-2">
              {evidence.photographs?.length > 0 && (
                <div className="flex items-center text-xs text-gray-600">
                  <Image size={12} className="mr-1 text-green-600" />
                  <span>{evidence.photographs.length} photo(s)</span>
                </div>
              )}
              {evidence.videos?.length > 0 && (
                <div className="flex items-center text-xs text-gray-600">
                  <Video size={12} className="mr-1 text-red-600" />
                  <span>{evidence.videos.length} video(s)</span>
                </div>
              )}
              {evidence.documents?.length > 0 && (
                <div className="flex items-center text-xs text-gray-600">
                  <File size={12} className="mr-1 text-blue-600" />
                  <span>{evidence.documents.length} document(s)</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Add Evidence Modal Component
const AddEvidenceModal = ({ isOpen, onClose, onSubmit, loading, cases }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handleFormSubmit = (data) => {
    const evidenceData = {
      ...data,
      seizedDate: new Date(data.seizedDate).toISOString()
    };
    onSubmit(evidenceData);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Evidence" size="lg">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Case *
            </label>
            <select
              {...register('caseId', { required: 'Case is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Case</option>
              {cases?.map(caseItem => (
                <option key={caseItem._id} value={caseItem._id}>
                  {caseItem.caseNumber} - {caseItem.crimeType}
                </option>
              ))}
            </select>
            {errors.caseId && (
              <p className="mt-1 text-sm text-red-600">{errors.caseId.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Evidence Type *
            </label>
            <select
              {...register('type', { required: 'Evidence type is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Type</option>
              {Object.values(EVIDENCE_TYPES).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location Found
            </label>
            <input
              type="text"
              {...register('locationFound')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Where evidence was found"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              {...register('quantity')}
              defaultValue={1}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit
            </label>
            <input
              type="text"
              {...register('unit')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="kg, pieces, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Condition
            </label>
            <select
              {...register('condition')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Condition</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
              <option value="Damaged">Damaged</option>
            </select>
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

// File Upload Modal Component
const FileUploadModal = ({ isOpen, onClose, onUpload, loading, evidence }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [description, setDescription] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file size
      const maxSize = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 20 * 1024 * 1024;
      if (file.size > maxSize) {
        toast.error(`File size too large. Maximum size: ${maxSize / (1024 * 1024)}MB`);
        return;
      }
      setSelectedFile(file);
      setDescription(`Evidence file - ${file.name}`);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !evidence) return;

    try {
      await onUpload(evidence._id, selectedFile, description);
      setSelectedFile(null);
      setDescription('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setDescription('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) return <Image size={16} className="text-green-600" />;
    if (fileType.startsWith('video/')) return <Video size={16} className="text-red-600" />;
    return <File size={16} className="text-blue-600" />;
  };

  const getFileType = (file) => {
    if (file.type.startsWith('image/')) return 'Image';
    if (file.type.startsWith('video/')) return 'Video';
    return 'Document';
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upload Evidence File" size="md">
      <div className="space-y-4">
        {evidence && (
          <div className="bg-blue-50 p-3 rounded-md">
            <p className="text-sm text-blue-700">
              Uploading file for evidence: <strong>{evidence.evidenceId}</strong>
            </p>
            <p className="text-sm text-blue-600">{evidence.description}</p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select File
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Upload size={16} className="mr-2" />
              Choose File
            </button>
            <p className="text-xs text-gray-500 mt-2">
              Supported: Images, Videos, PDF, Word, Excel, Text files
            </p>
            <p className="text-xs text-gray-500">
              Max size: 50MB for videos, 20MB for other files
            </p>
          </div>
        </div>

        {selectedFile && (
          <div className="bg-gray-50 p-3 rounded-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {getFileIcon(selectedFile.type)}
                <span className="ml-2 text-sm font-medium text-gray-700">
                  {selectedFile.name}
                </span>
              </div>
              <button
                onClick={() => setSelectedFile(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Type: {getFileType(selectedFile)} • Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)}MB
            </p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Describe this file..."
          />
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
            onClick={handleUpload}
            disabled={!selectedFile || loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Uploading...' : 'Upload File'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

// View Files Modal Component with Image Preview
const ViewFilesModal = ({ isOpen, onClose, evidence, onDeleteFile, deleting }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  if (!evidence) return null;

  const handleImageClick = (file) => {
    if (file.resourceType === 'image') {
      setSelectedImage(file);
      setShowImageModal(true);
    } else if (file.resourceType === 'video') {
      setSelectedVideo(file);
      setShowVideoModal(true);
    } else {
      // For documents, open in new tab
      window.open(file.cloudinaryUrl, '_blank');
    }
  };

  const renderFileSection = (title, files, icon, fileType) => {
    if (!files || files.length === 0) return null;

    return (
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
          {icon}
          <span className="ml-2">{title} ({files.length})</span>
        </h4>
        
        {fileType === 'image' ? (
          // Image Grid Layout
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {files.map((file, index) => (
              <div key={file._id || index} className="relative group">
                <div 
                  className="border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleImageClick(file)}
                >
                  <img
                    src={file.cloudinaryUrl}
                    alt={file.description || `Evidence image ${index + 1}`}
                    className="w-full h-32 object-cover"
                    loading="lazy"
                  />
                  <div className="p-2 bg-white">
                    <p className="text-xs font-medium text-gray-900 truncate">
                      {file.filename || `Image ${index + 1}`}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {file.description}
                    </p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteFile(evidence._id, file._id);
                    }}
                    disabled={deleting}
                    className="p-1 bg-red-600 text-white rounded-full hover:bg-red-700 disabled:opacity-50"
                    title="Delete File"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : fileType === 'video' ? (
          // Video Grid Layout
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {files.map((file, index) => (
              <div key={file._id || index} className="relative group border border-gray-200 rounded-lg overflow-hidden">
                <div 
                  className="cursor-pointer relative"
                  onClick={() => handleImageClick(file)}
                >
                  <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                    <div className="text-center">
                      <Video size={32} className="text-red-600 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Video File</p>
                      <p className="text-xs text-gray-500">Click to play</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all flex items-center justify-center">
                    <div className="bg-white bg-opacity-90 rounded-full p-3">
                      <Play size={20} className="text-red-600" fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-white">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.filename || `Video ${index + 1}`}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {file.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    Size: {(file.size / (1024 * 1024)).toFixed(2)}MB
                  </p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteFile(evidence._id, file._id);
                    }}
                    disabled={deleting}
                    className="p-1 bg-red-600 text-white rounded-full hover:bg-red-700 disabled:opacity-50"
                    title="Delete File"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // List Layout for Documents
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {files.map((file, index) => (
              <div key={file._id || index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div 
                      className="flex-shrink-0 cursor-pointer"
                      onClick={() => handleImageClick(file)}
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <File size={20} className="text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p 
                        className="text-sm font-medium text-gray-900 truncate cursor-pointer hover:text-blue-600"
                        onClick={() => handleImageClick(file)}
                      >
                        {file.filename || `Document ${index + 1}`}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {file.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        Size: {(file.size / (1024 * 1024)).toFixed(2)}MB • 
                        Uploaded: {formatDate(file.uploadedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-1 ml-2">
                    <button
                      onClick={() => handleImageClick(file)}
                      className="p-1 text-blue-600 hover:text-blue-800"
                      title="View File"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => onDeleteFile(evidence._id, file._id)}
                      disabled={deleting}
                      className="p-1 text-red-600 hover:text-red-800 disabled:opacity-50"
                      title="Delete File"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Evidence Files" size="xl">
        <div className="space-y-4">
          <div className="bg-gray-50 p-3 rounded-md">
            <p className="text-sm text-gray-700">
              <strong>Evidence:</strong> {evidence.evidenceId} - {evidence.description}
            </p>
          </div>

          {renderFileSection('Photographs', evidence.photographs, <Image size={20} className="text-green-600" />, 'image')}
          {renderFileSection('Videos', evidence.videos, <Video size={20} className="text-red-600" />, 'video')}
          {renderFileSection('Documents', evidence.documents, <File size={20} className="text-blue-600" />, 'document')}

          {(!evidence.photographs?.length && !evidence.videos?.length && !evidence.documents?.length) && (
            <div className="text-center py-8">
              <File size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No files uploaded for this evidence yet.</p>
            </div>
          )}
        </div>
      </Modal>

      {/* Image Preview Modal */}
      {selectedImage && (
        <Modal 
          isOpen={showImageModal} 
          onClose={() => setShowImageModal(false)}
          title="Image Preview"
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
              <p><strong>Filename:</strong> {selectedImage.filename}</p>
              <p><strong>Description:</strong> {selectedImage.description}</p>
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

      {/* Video Preview Modal */}
      {selectedVideo && (
        <Modal 
          isOpen={showVideoModal} 
          onClose={() => setShowVideoModal(false)}
          title="Video Preview"
          size="lg"
        >
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <video
                controls
                className="w-full rounded"
                src={selectedVideo.cloudinaryUrl}
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>Filename:</strong> {selectedVideo.filename}</p>
              <p><strong>Description:</strong> {selectedVideo.description}</p>
              <p><strong>Size:</strong> {(selectedVideo.size / (1024 * 1024)).toFixed(2)}MB</p>
              <p><strong>Uploaded:</strong> {formatDate(selectedVideo.uploadedAt)}</p>
            </div>

            <div className="flex justify-between pt-4 border-t">
              <a
                href={selectedVideo.cloudinaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
              >
                <Download size={16} className="mr-2" />
                Download Video
              </a>
              <button
                onClick={() => setShowVideoModal(false)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

// QR Code Modal Component
const QRCodeModal = ({ isOpen, onClose, evidence }) => {
  if (!evidence) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Evidence QR Code" size="sm">
      <div className="text-center">
        <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300 mb-4">
          {/* QR Code would be generated here */}
          <div className="w-48 h-48 bg-gray-100 flex items-center justify-center mx-auto">
            <QrCode size={64} className="text-gray-400" />
          </div>
        </div>
        
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Evidence ID:</strong> {evidence.evidenceId}</p>
          <p><strong>Description:</strong> {evidence.description}</p>
          <p><strong>Case:</strong> {evidence.caseId?.caseNumber}</p>
          <p><strong>Location:</strong> {evidence.currentLocation}</p>
        </div>

        <div className="mt-4 flex space-x-2">
          <button
            onClick={() => window.print()}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Print
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default Evidence;