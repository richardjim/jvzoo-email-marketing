import React, { useState } from 'react';
import { Send, Copy, AlertCircle, Clock } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

function CampaignTable() {
  const { state, dispatch } = useAppContext();
  const [sendingCampaigns, setSendingCampaigns] = useState(new Set());

  const getStatusColor = (status) => {
    const colors = {
      draft: 'inline-flex px-2 py-1 text-xs font-medium rounded-full text-gray-600 bg-gray-100',
      sending: 'inline-flex px-2 py-1 text-xs font-medium rounded-full text-blue-600 bg-blue-100',
      sent: 'inline-flex px-2 py-1 text-xs font-medium rounded-full text-green-600 bg-green-100',
      failed: 'inline-flex px-2 py-1 text-xs font-medium rounded-full text-red-600 bg-red-100'
    };
    return colors[status] || colors.draft;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculatePercentage = (value, total) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(1);
  };

  const handleSendCampaign = async (campaignId) => {
    setSendingCampaigns(prev => new Set([...prev, campaignId]));
    
    // Update campaign status to sending
    dispatch({ 
      type: 'UPDATE_CAMPAIGN', 
      payload: { id: campaignId, status: 'sending' }
    });

    try {
      // Simulate sending process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Update to sent with mock metrics
      const campaign = state.campaigns.find(c => c.id === campaignId);
      const opens = Math.floor(Math.random() * campaign.recipients * 0.4);
      const clicks = Math.floor(Math.random() * opens * 0.3);
      
      dispatch({ 
        type: 'UPDATE_CAMPAIGN', 
        payload: { 
          id: campaignId, 
          status: 'sent',
          opens,
          clicks,
          sentAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Failed to send campaign:', error);
      dispatch({ 
        type: 'UPDATE_CAMPAIGN', 
        payload: { 
          id: campaignId, 
          status: 'failed', 
          error: error.message 
        }
      });
    } finally {
      setSendingCampaigns(prev => {
        const newSet = new Set(prev);
        newSet.delete(campaignId);
        return newSet;
      });
    }
  };

  const handleDuplicateCampaign = (campaignId) => {
    const originalCampaign = state.campaigns.find(c => c.id === campaignId);
    if (!originalCampaign) return;

    const duplicatedCampaign = {
      ...originalCampaign,
      id: Date.now(),
      subject: `Copy of ${originalCampaign.subject}`,
      status: 'draft',
      opens: 0,
      clicks: 0,
      createdAt: new Date().toISOString().split('T')[0],
      sentAt: null
    };

    dispatch({ type: 'ADD_CAMPAIGN', payload: duplicatedCampaign });
  };

  const sortedCampaigns = [...state.campaigns].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Campaign History</h3>
      </div>
      
      {state.campaigns.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          <div className="w-12 h-12 mx-auto mb-3 text-gray-300">
            📧
          </div>
          <p className="text-lg font-medium">No campaigns created yet</p>
          <p className="text-sm">Create your first email campaign above</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Campaign</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Recipients</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Performance</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Created</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedCampaigns.map(campaign => {
                const openRate = calculatePercentage(campaign.opens, campaign.recipients);
                const clickRate = calculatePercentage(campaign.clicks, campaign.recipients);
                const isSending = sendingCampaigns.has(campaign.id) || campaign.status === 'sending';
                
                return (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-gray-900 max-w-xs truncate" title={campaign.subject}>
                          {campaign.subject}
                        </div>
                        <div className="text-sm text-gray-500">
                          Segment: {campaign.segment === 'all' ? 'All' : campaign.segment}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={getStatusColor(isSending ? 'sending' : campaign.status)}>
                        {isSending ? 'sending' : campaign.status}
                      </span>
                      {campaign.error && (
                        <div className="mt-1 flex items-center text-xs text-red-600" title={campaign.error}>
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Failed
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {campaign.recipients}
                    </td>
                    <td className="px-4 py-3">
                      {campaign.status === 'sent' ? (
                        <div className="text-sm">
                          <div>Opens: {campaign.opens} ({openRate}%)</div>
                          <div>Clicks: {campaign.clicks} ({clickRate}%)</div>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">No data yet</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {formatDate(campaign.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2">
                        {campaign.status === 'draft' && !isSending && (
                          <button
                            onClick={() => handleSendCampaign(campaign.id)}
                            className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition-colors"
                            title="Send Campaign via Restack"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        )}
                        
                        {isSending && (
                          <div className="flex items-center text-blue-600 text-sm">
                            <Clock className="animate-spin w-4 h-4 mr-1" />
                            Sending...
                          </div>
                        )}
                        
                        <button
                          onClick={() => handleDuplicateCampaign(campaign.id)}
                          className="text-gray-600 hover:text-gray-800 p-1 rounded hover:bg-gray-100 transition-colors"
                          title="Duplicate Campaign"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CampaignTable;