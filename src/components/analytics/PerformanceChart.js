import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { formatDate, calculatePercentage } from '../../utils/helpers';

function PerformanceChart({ analytics }) {
  const { state } = useAppContext();
  
  const sentCampaigns = state.campaigns.filter(c => c.status === 'sent');

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Campaign Performance</h3>
      
      {sentCampaigns.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-lg font-medium">No campaigns sent yet</p>
          <p className="text-sm">Send your first campaign to see performance data</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {sentCampaigns.reduce((sum, c) => sum + c.recipients, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Recipients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {sentCampaigns.reduce((sum, c) => sum + c.opens, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Opens</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {sentCampaigns.reduce((sum, c) => sum + c.clicks, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Clicks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {analytics ? `${analytics.averageOpenRate}%` : '0%'}
              </div>
              <div className="text-sm text-gray-600">Avg. Open Rate</div>
            </div>
          </div>

          {/* Campaign List */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Individual Campaign Performance</h4>
            {sentCampaigns.map(campaign => {
              const openRate = calculatePercentage(campaign.opens, campaign.recipients);
              const clickRate = calculatePercentage(campaign.clicks, campaign.recipients);
              const openWidth = Math.min(parseFloat(openRate), 100);
              const clickWidth = Math.min(parseFloat(clickRate), 100);
              
              return (
                <div key={campaign.id} className="p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 truncate" title={campaign.subject}>
                        {campaign.subject}
                      </h5>
                      <p className="text-sm text-gray-600">
                        Sent {formatDate(campaign.createdAt)} • {campaign.recipients} recipients
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {campaign.opens} opens ({openRate}%)
                      </div>
                      <div className="text-sm text-gray-600">
                        {campaign.clicks} clicks ({clickRate}%)
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Open Rate</span>
                        <span className="font-medium">{openRate}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${openWidth}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Click Rate</span>
                        <span className="font-medium">{clickRate}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${clickWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  {campaign.messageId && (
                    <div className="mt-2 text-xs text-gray-500">
                      Message ID: {campaign.messageId}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Performance Tips */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-900 mb-2">📈 Performance Tips</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Industry average open rate for marketing emails is 21.33%</li>
              <li>• Industry average click rate is 2.62%</li>
              <li>• Send emails Tuesday-Thursday for better engagement</li>
              <li>• Personalized subject lines can increase opens by 26%</li>
              <li>• A/B test different send times and content</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default PerformanceChart;