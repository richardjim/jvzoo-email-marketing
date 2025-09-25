import React, { useState } from 'react';
import CampaignForm from './CampaignForm';
import CampaignTable from './CampaignTable';
import EmailPreview from './EmailPreview';
// import EmailTemplates from './EmailTemplates';

function CampaignManager() {
  const [previewEmail, setPreviewEmail] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const handlePreviewEmail = (emailData) => {
    setPreviewEmail(emailData);
    setShowPreview(true);
  };

  const handleClosePreview = () => {
    setShowPreview(false);
    setPreviewEmail(null);
  };

  return (
    <div className="p-6">
      {/* <EmailTemplates /> */}
      <CampaignForm onPreview={handlePreviewEmail} />
      <CampaignTable />
      
      {showPreview && (
        <EmailPreview 
          previewEmail={previewEmail} 
          onClose={handleClosePreview} 
        />
      )}
    </div>
  );
}

export default CampaignManager;