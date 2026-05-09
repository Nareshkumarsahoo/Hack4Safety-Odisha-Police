import { format, parseISO } from 'date-fns';

export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return '-';
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(dateObj, formatStr);
  } catch (error) {
    return '-';
  }
};

export const formatDateTime = (date) => {
  return formatDate(date, 'dd/MM/yyyy HH:mm');
};

export const getStatusColor = (status) => {
  const colors = {
    'Under Investigation': 'bg-yellow-100 text-yellow-800',
    'Chargesheet Filed': 'bg-blue-100 text-blue-800',
    'Closed': 'bg-green-100 text-green-800',
    'Trial Ongoing': 'bg-purple-100 text-purple-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getPriorityColor = (priority) => {
  const colors = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'Low': 'bg-green-100 text-green-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
};

export const generateCaseNumber = (policeStation, count) => {
  const year = new Date().getFullYear();
  const serial = count.toString().padStart(4, '0');
  return `${policeStation}/${year}/${serial}`;
};

// Add this to your existing helpers.js file
export const EVIDENCE_TYPES = {
  DOCUMENT: 'Document',
  WEAPON: 'Weapon',
  ELECTRONIC: 'Electronic',
  CLOTHING: 'Clothing',
  DRUGS: 'Drugs',
  OTHER: 'Other'
};

// Add this to your existing helpers.js
export const CASE_STATUS = {
  UNDER_INVESTIGATION: 'Under Investigation',
  CHARGESHEET_FILED: 'Chargesheet Filed',
  CLOSED: 'Closed',
  TRIAL_ONGOING: 'Trial Ongoing'
};

export const validateFile = (file, maxSize = 10 * 1024 * 1024) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf'];
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, message: 'Invalid file type' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, message: 'File size too large' };
  }
  
  return { valid: true };
};