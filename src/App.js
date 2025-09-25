import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/common/Header';
import WorkflowStatus from './components/common/WorkflowStatus';
import ContactManager from './components/contacts/ContactManager';
import CampaignManager from './components/campaigns/CampaignManager';
import Analytics from './components/analytics/Analytics';
import ConfigPanel from './components/config/ConfigPanel';
import { Users, Mail, BarChart3 } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('contacts');
  const [showConfig, setShowConfig] = useState(false);

  const tabs = [
    { id: 'contacts', label: 'Contact Management', icon: Users },
    { id: 'campaigns', label: 'Campaigns', icon: Mail },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'contacts':
        return <ContactManager />;
      case 'campaigns':
        return <CampaignManager />;
      case 'analytics':
        return <Analytics />;
      default:
        return <ContactManager />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-6">
          <Header onConfigToggle={() => setShowConfig(!showConfig)} />
          
          {showConfig && <ConfigPanel onClose={() => setShowConfig(false)} />}
          
          <WorkflowStatus />
          
          {/* Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-sm mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {renderActiveTab()}
          </div>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;