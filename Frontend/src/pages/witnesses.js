// pages/witnesses.js
import { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Filter,
  Phone,
  Mail,
  MapPin,
  FileText,
  Shield,
  Scale,
  Calendar,
  UserCheck,
  AlertCircle,
  Loader,
  RefreshCw
} from 'lucide-react';

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to handle API responses
const handleApiResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  
  // Check if response is JSON
  if (contentType && contentType.includes('application/json')) {
    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.message || `HTTP error! status: ${response.status}`);
    }
    
    return result;
  } else {
    // Handle non-JSON response (HTML errors, etc.)
    const text = await response.text();
    throw new Error(`Server returned unexpected response. Status: ${response.status}`);
  }
};

const Witnesses = () => {
  const [witnesses, setWitnesses] = useState([]);
  const [cases, setCases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCase, setFilterCase] = useState('all');
  const [selectedWitness, setSelectedWitness] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Mock data for development
  const mockWitnesses = [
    {
      _id: '1',
      name: "Rahul Sharma",
      contact: "+91 9876543210",
      email: "rahul@example.com",
      address: "123 MG Road, Delhi",
      age: 35,
      gender: "Male",
      occupation: "Businessman",
      caseNumber: "FIR-2024-001",
      firNumber: "FIR-2024-001",
      statement: "I witnessed the incident at the market near the intersection around 2:30 PM.",
      statementDate: "2024-01-15",
      statementLocation: "Police Station, Delhi",
      witnessType: "Eye Witness",
      status: "Statement Recorded",
      priority: "High",
      reliability: "High",
      lastContacted: "2024-01-20T10:30:00Z",
      policeStation: "Delhi PS",
      district: "Delhi"
    },
    {
      _id: '2',
      name: "Priya Singh",
      contact: "+91 8765432109",
      email: "priya@example.com",
      address: "456 Connaught Place, Delhi",
      age: 28,
      gender: "Female",
      occupation: "Software Engineer",
      caseNumber: "FIR-2024-002",
      firNumber: "FIR-2024-002",
      statement: "I heard loud arguments from the neighboring apartment before the incident occurred.",
      statementDate: "2024-01-16",
      statementLocation: "Witness's Residence",
      witnessType: "Hearsay Witness",
      status: "Pending",
      priority: "Medium",
      reliability: "Medium",
      lastContacted: "2024-01-18T14:20:00Z",
      policeStation: "Delhi PS",
      district: "Delhi"
    }
  ];

  const mockCases = [
    {
      _id: '1',
      caseNumber: 'FIR-2024-001',
      firNumber: 'FIR-2024-001',
      crimeType: 'Robbery',
      policeStation: 'Delhi PS',
      district: 'Delhi'
    },
    {
      _id: '2',
      caseNumber: 'FIR-2024-002',
      firNumber: 'FIR-2024-002',
      crimeType: 'Assault',
      policeStation: 'Delhi PS',
      district: 'Delhi'
    },
    {
      _id: '3',
      caseNumber: 'FIR-2024-003',
      firNumber: 'FIR-2024-003',
      crimeType: 'Burglary',
      policeStation: 'Delhi PS',
      district: 'Delhi'
    }
  ];

  // Fetch witnesses and cases from API
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Try to fetch from API first
      const [witnessesResult, casesResult] = await Promise.all([
        fetchWitnesses(),
        fetchCases()
      ]);

      setWitnesses(witnessesResult);
      setCases(casesResult);
    } catch (err) {
      console.error('Error fetching data from API:', err);
      // Fallback to mock data
      setWitnesses(mockWitnesses);
      setCases(mockCases);
      setError('Using demo data. Backend server not available.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWitnesses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/witnesses`);
      const result = await handleApiResponse(response);
      return result.data || result || [];
    } catch (error) {
      console.error('Error fetching witnesses:', error);
      throw error;
    }
  };

  const fetchCases = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cases`);
      const result = await handleApiResponse(response);
      return result.data || result || [];
    } catch (error) {
      console.error('Error fetching cases:', error);
      throw error;
    }
  };

  const filteredWitnesses = witnesses.filter(witness => {
    const matchesSearch = witness.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         witness.caseNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         witness.firNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         witness.contact?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || witness.status === filterStatus;
    const matchesCase = filterCase === 'all' || witness.caseNumber === filterCase;

    return matchesSearch && matchesStatus && matchesCase;
  });

  const handleViewWitness = (witness) => {
    setSelectedWitness(witness);
    setIsEditMode(false);
    setIsModalOpen(true);
  };

  const handleEditWitness = (witness) => {
    setSelectedWitness(witness);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleDeleteWitness = async (id) => {
    if (confirm('Are you sure you want to delete this witness?')) {
      try {
        setActionLoading(true);
        const response = await fetch(`${API_BASE_URL}/witnesses/${id}`, { 
          method: 'DELETE' 
        });
        await handleApiResponse(response);
        
        // Remove from local state
        setWitnesses(witnesses.filter(w => w._id !== id));
        alert('Witness deleted successfully!');
      } catch (error) {
        console.error('Error deleting witness:', error);
        // For demo purposes, still remove from local state
        setWitnesses(witnesses.filter(w => w._id !== id));
        alert('Witness deleted from local state (demo mode)');
      } finally {
        setActionLoading(false);
      }
    }
  };

  const handleSaveWitness = async (witnessData) => {
    try {
      setActionLoading(true);
      
      let savedWitness;
      
      // Try to save to API first
      try {
        const method = witnessData._id ? 'PUT' : 'POST';
        const url = witnessData._id ? `${API_BASE_URL}/witnesses/${witnessData._id}` : `${API_BASE_URL}/witnesses`;
        
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(witnessData)
        });

        const result = await handleApiResponse(response);
        savedWitness = result.data || result;
      } catch (apiError) {
        console.error('API save failed, using local state:', apiError);
        // Fallback to local state management
        savedWitness = {
          ...witnessData,
          _id: witnessData._id || Date.now().toString(),
          createdAt: new Date().toISOString()
        };
      }

      // Update local state
      if (witnessData._id) {
        setWitnesses(witnesses.map(w => w._id === savedWitness._id ? savedWitness : w));
      } else {
        setWitnesses([...witnesses, savedWitness]);
      }
      
      setIsModalOpen(false);
      alert(`Witness ${witnessData._id ? 'updated' : 'created'} successfully!`);
    } catch (error) {
      console.error('Error saving witness:', error);
      alert('Error saving witness: ' + error.message);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Contacted': 'bg-blue-100 text-blue-800 border border-blue-200',
      'Statement Recorded': 'bg-green-100 text-green-800 border border-green-200',
      'Examined in Court': 'bg-purple-100 text-purple-800 border border-purple-200',
      'Unavailable': 'bg-red-100 text-red-800 border border-red-200',
      'Hostile': 'bg-red-100 text-red-800 border border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'Low': 'bg-green-100 text-green-800 border border-green-200',
      'Medium': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'High': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Critical': 'bg-red-100 text-red-800 border border-red-200'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  const useMockDataOnly = () => {
    setWitnesses(mockWitnesses);
    setCases(mockCases);
    setError(null);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="mx-auto h-12 w-12 text-orange-600 animate-spin" />
          <p className="mt-4 text-gray-600">Loading witnesses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Witness Management</h1>
              <p className="text-gray-600">Manage witness statements and court appearances</p>
              {error && (
                <div className="flex items-center space-x-2 mt-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm text-yellow-600">{error}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={fetchData}
              className="flex items-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
            <button
              onClick={() => {
                setSelectedWitness(null);
                setIsEditMode(true);
                setIsModalOpen(true);
              }}
              className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Witness</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search by name, case, FIR, or contact..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Contacted">Contacted</option>
              <option value="Statement Recorded">Statement Recorded</option>
              <option value="Examined in Court">Examined in Court</option>
              <option value="Unavailable">Unavailable</option>
              <option value="Hostile">Hostile</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4 text-gray-400" />
            <select
              value={filterCase}
              onChange={(e) => setFilterCase(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">All Cases</option>
              {cases.map((caseItem) => (
                <option key={caseItem._id} value={caseItem.caseNumber}>
                  {caseItem.caseNumber} - {caseItem.crimeType}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Witnesses</p>
              <p className="text-2xl font-bold text-gray-900">{witnesses.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Statement Recorded</p>
              <p className="text-2xl font-bold text-gray-900">
                {witnesses.filter(w => w.status === 'Statement Recorded').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Users className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {witnesses.filter(w => w.status === 'Pending').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Critical Priority</p>
              <p className="text-2xl font-bold text-gray-900">
                {witnesses.filter(w => w.priority === 'Critical').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Witness List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Witness
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Case/FIR
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredWitnesses.map((witness) => (
                <tr key={witness._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{witness.name}</div>
                      <div className="text-sm text-gray-500">{witness.contact}</div>
                      <div className="text-xs text-gray-400">
                        {witness.age && `${witness.age} years, `}{witness.gender}
                        {witness.occupation && ` • ${witness.occupation}`}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{witness.caseNumber}</div>
                    <div className="text-xs text-gray-500">FIR: {witness.firNumber}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {witness.witnessType}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(witness.status)}`}>
                      {witness.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(witness.priority)}`}>
                      {witness.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {witness.lastContacted ? new Date(witness.lastContacted).toLocaleDateString('en-IN') : 'Never'}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewWitness(witness)}
                        className="text-blue-600 hover:text-blue-900 p-1 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditWitness(witness)}
                        className="text-orange-600 hover:text-orange-900 p-1 transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteWitness(witness._id)}
                        className="text-red-600 hover:text-red-900 p-1 transition-colors"
                        title="Delete"
                        disabled={actionLoading}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredWitnesses.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No witnesses found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || filterStatus !== 'all' || filterCase !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by adding a new witness.'}
            </p>
          </div>
        )}
      </div>

      {/* Witness Modal */}
      {isModalOpen && (
        <WitnessModal
          witness={selectedWitness}
          isEditMode={isEditMode}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveWitness}
          cases={cases}
          loading={actionLoading}
        />
      )}
    </div>
  );
};

// Witness Modal Component (keep your existing modal component)
const WitnessModal = ({ witness, isEditMode, onClose, onSave, cases, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    address: '',
    age: '',
    gender: 'Male',
    occupation: '',
    caseNumber: '',
    statement: '',
    statementDate: new Date().toISOString().split('T')[0],
    statementLocation: '',
    witnessType: 'Eye Witness',
    status: 'Pending',
    priority: 'Medium',
    reliability: 'Unverified',
    preferredContactMethod: 'Phone',
    protectionRequired: false,
    protectionDetails: '',
    threatLevel: 'Low',
    idProofType: 'Aadhar',
    idProofNumber: ''
  });

  useEffect(() => {
    if (witness) {
      setFormData({
        ...witness,
        statementDate: witness.statementDate ? witness.statementDate.split('T')[0] : new Date().toISOString().split('T')[0]
      });
    } else {
      // Reset form for new witness
      setFormData({
        name: '',
        contact: '',
        email: '',
        address: '',
        age: '',
        gender: 'Male',
        occupation: '',
        caseNumber: '',
        statement: '',
        statementDate: new Date().toISOString().split('T')[0],
        statementLocation: '',
        witnessType: 'Eye Witness',
        status: 'Pending',
        priority: 'Medium',
        reliability: 'Unverified',
        preferredContactMethod: 'Phone',
        protectionRequired: false,
        protectionDetails: '',
        threatLevel: 'Low',
        idProofType: 'Aadhar',
        idProofNumber: ''
      });
    }
  }, [witness]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {isEditMode ? (witness ? 'Edit Witness' : 'Add Witness') : 'Witness Details'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
              disabled={loading}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  Personal Information
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="tel"
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-400 h-4 w-4" />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      rows={3}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Case & Statement Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Scale className="h-5 w-5" />
                  Case Information
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Case Number *
                  </label>
                  <select
                    name="caseNumber"
                    value={formData.caseNumber}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    required
                  >
                    <option value="">Select Case</option>
                    {cases.map((caseItem) => (
                      <option key={caseItem._id} value={caseItem.caseNumber}>
                        {caseItem.caseNumber} - {caseItem.crimeType}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Witness Type
                    </label>
                    <select
                      name="witnessType"
                      value={formData.witnessType}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    >
                      <option value="Eye Witness">Eye Witness</option>
                      <option value="Hearsay Witness">Hearsay Witness</option>
                      <option value="Expert Witness">Expert Witness</option>
                      <option value="Character Witness">Character Witness</option>
                      <option value="Complainant">Complainant</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Statement Recorded">Statement Recorded</option>
                      <option value="Examined in Court">Examined in Court</option>
                      <option value="Unavailable">Unavailable</option>
                      <option value="Hostile">Hostile</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Priority
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reliability
                    </label>
                    <select
                      name="reliability"
                      value={formData.reliability}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                    >
                      <option value="Unverified">Unverified</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Statement Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <input
                        type="date"
                        name="statementDate"
                        value={formData.statementDate}
                        onChange={handleChange}
                        disabled={!isEditMode}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Statement Location
                    </label>
                    <input
                      type="text"
                      name="statementLocation"
                      value={formData.statementLocation}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                      placeholder="Police station or location"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Witness Statement */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Witness Statement</h3>
              <textarea
                name="statement"
                value={formData.statement}
                onChange={handleChange}
                disabled={!isEditMode}
                rows={6}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                placeholder="Enter the detailed witness statement here..."
                required
              />
            </div>

            {/* Safety & Protection */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Safety & Protection
                </h3>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="protectionRequired"
                    checked={formData.protectionRequired}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Protection Required
                  </label>
                </div>

                {formData.protectionRequired && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Protection Details
                    </label>
                    <textarea
                      name="protectionDetails"
                      value={formData.protectionDetails}
                      onChange={handleChange}
                      disabled={!isEditMode}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                      placeholder="Specify protection requirements..."
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Threat Level
                  </label>
                  <select
                    name="threatLevel"
                    value={formData.threatLevel}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              {/* ID Proof */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Identity Proof</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ID Proof Type
                  </label>
                  <select
                    name="idProofType"
                    value={formData.idProofType}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                  >
                    <option value="Aadhar">Aadhar</option>
                    <option value="Voter ID">Voter ID</option>
                    <option value="Driving License">Driving License</option>
                    <option value="PAN">PAN</option>
                    <option value="Passport">Passport</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ID Proof Number
                  </label>
                  <input
                    type="text"
                    name="idProofNumber"
                    value={formData.idProofNumber}
                    onChange={handleChange}
                    disabled={!isEditMode}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              {isEditMode && (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white text-sm font-medium rounded-lg transition-colors flex items-center space-x-2"
                >
                  {loading && <Loader className="h-4 w-4 animate-spin" />}
                  <span>{loading ? 'Saving...' : (witness ? 'Update Witness' : 'Add Witness')}</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Witnesses;