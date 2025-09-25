import React, { useState } from 'react';
import { Upload, AlertCircle } from 'lucide-react';
import { useContacts } from '../../hooks/useContacts';
import { validateBulkUpload } from '../../utils/validation';

function BulkUpload() {
  const { addContacts } = useContacts();
  const [bulkUploadData, setBulkUploadData] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleBulkUpload = async () => {
    if (!bulkUploadData.trim()) return;

    const validation = validateBulkUpload(bulkUploadData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsUploading(true);
    setErrors([]);

    try {
      await addContacts(validation.validContacts);
      setBulkUploadData('');
    } catch (error) {
      setErrors([error.message]);
    } finally {
      setIsUploading(false);
    }
  };

  const sampleData = `john@jvzoo.com, John Marketing, vip
jane.affiliate@gmail.com, Jane Promoter, general
partner@example.com, Bob Wilson, trial`;

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="font-semibold mb-3 flex items-center">
        <Upload className="w-5 h-5 mr-2" />
        Bulk Upload JVZoo Affiliates
      </h3>
      
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          CSV Data (email, name, segment)
        </label>
        <textarea
          value={bulkUploadData}
          onChange={(e) => setBulkUploadData(e.target.value)}
          placeholder={sampleData}
          className="textarea-field h-24 font-mono text-sm"
          disabled={isUploading}
        />
      </div>
      
      {errors.length > 0 && (
        <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center mb-2">
            <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
            <span className="text-sm font-medium text-red-800">Validation Errors:</span>
          </div>
          <ul className="text-sm text-red-700 space-y-1">
            {errors.slice(0, 5).map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
            {errors.length > 5 && (
              <li className="font-medium">... and {errors.length - 5} more errors</li>
            )}
          </ul>
        </div>
      )}
      
      <button
        onClick={handleBulkUpload}
        disabled={isUploading || !bulkUploadData.trim()}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isUploading ? 'Processing via Restack...' : 'Upload & Process Contacts'}
      </button>
      
      <div className="mt-3 text-xs text-gray-600">
        <p>Format: email, name, segment (one per line)</p>
        <p>Segments: general, vip, trial</p>
      </div>
    </div>
  );
}

export default BulkUpload;