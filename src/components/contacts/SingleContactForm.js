import React, { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { useContacts } from '../../hooks/useContacts';
import { validateContact } from '../../utils/validation';

function SingleContactForm() {
  const { addSingleContact } = useContacts();
  const [newContact, setNewContact] = useState({ 
    email: '', 
    name: '', 
    segment: 'general' 
  });
  const [isAdding, setIsAdding] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setNewContact(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddContact = async () => {
    if (!newContact.email && !newContact.name) return;

    const validation = validateContact(newContact);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsAdding(true);
    setErrors({});

    try {
      await addSingleContact(newContact);
      setNewContact({ email: '', name: '', segment: 'general' });
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsAdding(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isAdding) {
      handleAddContact();
    }
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="font-semibold mb-3 flex items-center">
        <Plus className="w-5 h-5 mr-2" />
        Add Single Affiliate Contact
      </h3>
      
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            value={newContact.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="affiliate@example.com"
            className={`input-field ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            disabled={isAdding}
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1 flex items-center">
              <AlertCircle className="w-3 h-3 mr-1" />
              {errors.email}
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            value={newContact.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="John Doe"
            className={`input-field ${errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            disabled={isAdding}
          />
          {errors.name && (
            <p className="text-red-600 text-sm mt-1 flex items-center">
              <AlertCircle className="w-3 h-3 mr-1" />
              {errors.name}
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Segment
          </label>
          <select
            value={newContact.segment}
            onChange={(e) => handleInputChange('segment', e.target.value)}
            className="select-field"
            disabled={isAdding}
          >
            <option value="general">General Affiliates</option>
            <option value="vip">VIP Partners</option>
            <option value="trial">Trial Users</option>
          </select>
        </div>
        
        {errors.general && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.general}
            </p>
          </div>
        )}
        
        <button
          onClick={handleAddContact}
          disabled={isAdding || (!newContact.email && !newContact.name)}
          className="btn-success w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAdding ? 'Adding Contact...' : 'Add Contact'}
        </button>
      </div>
      
      <div className="mt-3 text-xs text-gray-600">
        <p>Contact will be processed through validation workflow</p>
      </div>
    </div>
  );
}

export default SingleContactForm;