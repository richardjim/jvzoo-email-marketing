import React from 'react';
import { Settings, Mail } from 'lucide-react';

function Header({ onConfigToggle }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">JVZoo Email Marketing MVP</h1>
            <p className="text-gray-600">Powered by Restack Workflow Engine & Real Email APIs</p>
          </div>
        </div>
        <button
          onClick={onConfigToggle}
          className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span>Config</span>
        </button>
      </div>
    </div>
  );
}

export default Header;