import React, { useState } from 'react';
import { X, Save, Eye, EyeOff } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { validateConfig } from '../../utils/validation';

function ConfigPanel({ onClose }) {
  const { state, dispatch } = useAppContext();
  const [config, setConfig] = useState(state.config);
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSave = async () => {
    const validation = validateConfig(config);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSaving(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    dispatch({ type: 'UPDATE_CONFIG', payload: config });
    setIsSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Configuration Settings</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Restack Configuration */}
          <div>
            <h4 className="font-medium mb-3 text-gray-900">Restack Configuration</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  API Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKeys ? "text" : "password"}
                    value={config.restackApiKey}
                    onChange={(e) => handleInputChange('restackApiKey', e.target.value)}
                    placeholder="your-restack-api-key"
                    className={`input-field pr-10 ${errors.restackApiKey ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKeys(!showApiKeys)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showApiKeys ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                  </button>
                </div>
                {errors.restackApiKey && <p className="text-red-600 text-sm mt-1">{errors.restackApiKey}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Workflow URL
                </label>
                <input
                  type="url"
                  value={config.workflowUrl}
                  onChange={(e) => handleInputChange('workflowUrl', e.target.value)}
                  className="input-field"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Email Service Configuration */}
          <div>
            <h4 className="font-medium mb-3 text-gray-900">Email Service Configuration</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Service
                </label>
                <select
                  value={config.emailService}
                  onChange={(e) => handleInputChange('emailService', e.target.value)}
                  className="select-field"
                >
                  <option value="sendgrid">SendGrid</option>
                  <option value="aws-ses">AWS SES</option>
                  <option value="resend">Resend</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  API Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKeys ? "text" : "password"}
                    value={config.emailApiKey}
                    onChange={(e) => handleInputChange('emailApiKey', e.target.value)}
                    placeholder="your-email-service-api-key"
                    className={`input-field pr-10 ${errors.emailApiKey ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKeys(!showApiKeys)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showApiKeys ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                  </button>
                </div>
                {errors.emailApiKey && <p className="text-red-600 text-sm mt-1">{errors.emailApiKey}</p>}
              </div>
            </div>
          </div>

          {/* Sender Configuration */}
          <div>
            <h4 className="font-medium mb-3 text-gray-900">Sender Configuration</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Email
                </label>
                <input
                  type="email"
                  value={config.fromEmail}
                  onChange={(e) => handleInputChange('fromEmail', e.target.value)}
                  className={`input-field ${errors.fromEmail ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors.fromEmail && <p className="text-red-600 text-sm mt-1">{errors.fromEmail}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Name
                </label>
                <input
                  type="text"
                  value={config.fromName}
                  onChange={(e) => handleInputChange('fromName', e.target.value)}
                  className={`input-field ${errors.fromName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors.fromName && <p className="text-red-600 text-sm mt-1">{errors.fromName}</p>}
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2 text-blue-900">Free Tier Setup Instructions</h4>
            <div className="text-sm text-blue-800 space-y-2">
              <p><strong>Restack:</strong> Sign up at <a href="https://restack.com" target="_blank" rel="noopener noreferrer" className="underline">restack.com</a> for 10,000 free workflow executions/month</p>
              <p><strong>SendGrid:</strong> Get 100 free emails/day at <a href="https://sendgrid.com" target="_blank" rel="noopener noreferrer" className="underline">sendgrid.com</a></p>
              <p><strong>Note:</strong> Demo mode works without any API keys configured</p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save Configuration'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfigPanel;