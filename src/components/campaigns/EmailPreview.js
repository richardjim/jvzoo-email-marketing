import React from 'react';
import { XCircle } from 'lucide-react';

function EmailPreview({ previewEmail, onClose }) {
  if (!previewEmail) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Email Preview</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          {/* Email Info */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">To:</span>
                <span className="ml-1">{previewEmail.recipient.email}</span>
              </div>
              <div>
                <span className="text-gray-500">Recipients:</span>
                <span className="ml-1">{previewEmail.recipientCount}</span>
              </div>
            </div>
          </div>

          {/* Subject */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject:</label>
            <div className="p-2 bg-gray-50 rounded border">
              {previewEmail.subject}
            </div>
          </div>

          {/* Content */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Content:</label>
            <div className="border rounded p-3 whitespace-pre-wrap text-sm">
              {previewEmail.content}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailPreview;