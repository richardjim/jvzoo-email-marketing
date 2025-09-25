import { VALIDATION_RULES } from './constants';

export const validateEmail = (email) => {
  return VALIDATION_RULES.EMAIL.test(email);
};

export const validateName = (name) => {
  return VALIDATION_RULES.NAME.test(name);
};

export const validateSubjectLine = (subject) => {
  return subject.length >= VALIDATION_RULES.SUBJECT_LINE.MIN_LENGTH &&
         subject.length <= VALIDATION_RULES.SUBJECT_LINE.MAX_LENGTH;
};

export const validateEmailContent = (content) => {
  return content.length >= VALIDATION_RULES.EMAIL_CONTENT.MIN_LENGTH &&
         content.length <= VALIDATION_RULES.EMAIL_CONTENT.MAX_LENGTH;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(1);
};

export const formatNumber = (number) => {
  return new Intl.NumberFormat('en-US').format(number);
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

export const getStatusColor = (status) => {
  const statusColors = {
    approved: 'status-approved',
    rejected: 'status-rejected', 
    pending: 'status-pending',
    processing: 'status-processing',
    sent: 'status-sent',
    draft: 'status-draft',
    sending: 'status-sending',
    failed: 'status-failed'
  };
  return statusColors[status] || 'status-draft';
};

export const parseCSVData = (csvText) => {
  const lines = csvText.trim().split('\n');
  return lines.map((line, index) => {
    const [email, name, segment] = line.split(',').map(item => item.trim());
    return {
      email: email || `user${index}@example.com`,
      name: name || `User ${index}`,
      segment: segment || 'general'
    };
  }).filter(contact => validateEmail(contact.email));
};

export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const downloadCSV = (data, filename) => {
  const csvContent = data.map(row => 
    Object.values(row).map(val => `"${val}"`).join(',')
  ).join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
};