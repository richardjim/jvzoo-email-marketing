import React, { useState } from 'react';
import { Eye, Code, Save, AlertCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import EmailTemplates from './EmailTemplates';

function CampaignForm({ onPreview }) {
  const { state, dispatch } = useAppContext();
  const [campaignForm, setCampaignForm] = useState({
    subject: '',
    content: '',
    htmlContent: '',
    segment: 'all',
    previewMode: 'text'
  });
  const [errors, setErrors] = useState({});
  const [isCreating, setIsCreating] = useState(false);

  const approvedContacts = state.contacts.filter(c => c.status === 'approved');
  
  const getRecipientCount = () => {
    return campaignForm.segment === 'all' 
      ? approvedContacts.length
      : approvedContacts.filter(c => c.segment === campaignForm.segment).length;
  };

  const handleInputChange = (field, value) => {
    setCampaignForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSelectTemplate = (templateData) => {
    setCampaignForm(prev => ({
      ...prev,
      subject: templateData.subject,
      content: templateData.content
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!campaignForm.subject.trim()) {
      newErrors.subject = 'Subject line is required';
    } else if (campaignForm.subject.length < 10) {
      newErrors.subject = 'Subject line must be at least 10 characters';
    }
    
    if (!campaignForm.content.trim()) {
      newErrors.content = 'Email content is required';
    } else if (campaignForm.content.length < 50) {
      newErrors.content = 'Email content must be at least 50 characters';
    }
    
    return newErrors;
  };

  const handlePreview = () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const approvedContacts = state.contacts.filter(c => c.status === 'approved');
    const segmentedContacts = campaignForm.segment === 'all' 
      ? approvedContacts 
      : approvedContacts.filter(c => c.segment === campaignForm.segment);

    const sampleContact = segmentedContacts[0] || { 
      name: 'John Doe', 
      email: 'john@example.com',
      segment: 'general'
    };
    
    const processContent = (content) => content
      .replace(/-name-/g, sampleContact.name)
      .replace(/-email-/g, sampleContact.email)
      .replace(/-segment-/g, sampleContact.segment);

    const previewData = {
      subject: campaignForm.subject,
      content: processContent(campaignForm.content),
      htmlContent: campaignForm.htmlContent 
        ? processContent(campaignForm.htmlContent)
        : processContent(campaignForm.content).replace(/\n/g, '<br>'),
      recipient: sampleContact,
      recipientCount: segmentedContacts.length,
      segment: campaignForm.segment
    };

    if (onPreview) {
      onPreview(previewData);
    }
  };

  const handleCreateCampaign = async () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const recipientCount = getRecipientCount();
    if (recipientCount === 0) {
      setErrors({ general: 'No approved contacts in selected segment' });
      return;
    }

    setIsCreating(true);
    
    try {
      const campaign = {
        id: Date.now(),
        ...campaignForm,
        recipients: recipientCount,
        status: 'draft',
        opens: 0,
        clicks: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };

      dispatch({ type: 'ADD_CAMPAIGN', payload: campaign });
      
      setCampaignForm({
        subject: '',
        content: '',
        htmlContent: '',
        segment: 'all',
        previewMode: 'text'
      });
      setErrors({});
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsCreating(false);
    }
  };

  const recipientCount = getRecipientCount();

  return (
    <div className="space-y-6 mb-6">
      <EmailTemplates onSelectTemplate={handleSelectTemplate} />
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="font-semibold mb-4">Create New Campaign</h3>
        
        {/* Campaign Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject Line *
            </label>
            <input
              type="text"
              value={campaignForm.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              placeholder="Enter compelling subject line..."
              className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.subject ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300'
              }`}
            />
            {errors.subject && (
              <p className="text-red-600 text-sm mt-1 flex items-center">
                <AlertCircle className="w-3 h-3 mr-1" />
                {errors.subject}
              </p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target Segment
            </label>
            <select
              value={campaignForm.segment}
              onChange={(e) => handleInputChange('segment', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Segments ({approvedContacts.length} contacts)</option>
              <option value="general">General Affiliates ({approvedContacts.filter(c => c.segment === 'general').length})</option>
              <option value="vip">VIP Partners ({approvedContacts.filter(c => c.segment === 'vip').length})</option>
              <option value="trial">Trial Users ({approvedContacts.filter(c => c.segment === 'trial').length})</option>
            </select>
          </div>
        </div>

        {/* Content Type Selector */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Content Type</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => handleInputChange('previewMode', 'text')}
              className={`px-4 py-2 rounded-md transition-colors ${
                campaignForm.previewMode === 'text' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Text Content
            </button>
            <button
              type="button"
              onClick={() => handleInputChange('previewMode', 'html')}
              className={`px-4 py-2 rounded-md transition-colors ${
                campaignForm.previewMode === 'html' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              HTML Content
            </button>
          </div>
        </div>

        {/* Content Editor */}
        {campaignForm.previewMode === 'text' ? (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Content *
            </label>
            <textarea
              value={campaignForm.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Write your email content here... Use -name- and -email- for personalization"
              rows={10}
              className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm resize-none ${
                errors.content ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300'
              }`}
            />
            {errors.content && (
              <p className="text-red-600 text-sm mt-1 flex items-center">
                <AlertCircle className="w-3 h-3 mr-1" />
                {errors.content}
              </p>
            )}
            <div className="mt-1 text-sm text-gray-600">
              Personalization: Use -name-, -email-, -segment- in your content
            </div>
          </div>
        ) : (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <Code className="w-4 h-4 mr-1" />
              HTML Content
            </label>
            <textarea
              value={campaignForm.htmlContent}
              onChange={(e) => handleInputChange('htmlContent', e.target.value)}
              placeholder="<html><body><h1>Your HTML content here...</h1><p>Use -name- and -email- for personalization</p></body></html>"
              rows={10}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm resize-none"
            />
            <div className="mt-1 text-sm text-gray-600">
              HTML Editor: Use -name-, -email-, -segment- for personalization
            </div>
          </div>
        )}

        {/* Recipient Count */}
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-900">
              Recipients: {recipientCount} contacts
            </span>
            {recipientCount === 0 && (
              <span className="text-sm text-red-600 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                No approved contacts in selected segment
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={handlePreview}
            disabled={!campaignForm.subject || !campaignForm.content}
            className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Preview Email</span>
          </button>
          
          <button
            type="button"
            onClick={handleCreateCampaign}
            disabled={isCreating || !campaignForm.subject || !campaignForm.content || recipientCount === 0}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{isCreating ? 'Creating...' : 'Create Campaign'}</span>
          </button>
        </div>

        {errors.general && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.general}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CampaignForm;