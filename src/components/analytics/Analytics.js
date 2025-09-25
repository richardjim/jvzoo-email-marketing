import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Users, CheckCircle, Mail, TrendingUp } from 'lucide-react';

function Analytics() {
  const { state } = useAppContext();
  
  const metrics = [
    {
      title: 'Total Contacts',
      value: state.contacts?.length || 0,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Approved Contacts',
      value: state.contacts?.filter(c => c.status === 'approved').length || 0,
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Campaigns Sent',
      value: state.campaigns?.filter(c => c.status === 'sent').length || 0,
      icon: Mail,
      color: 'purple'
    },
    {
      title: 'Draft Campaigns',
      value: state.campaigns?.filter(c => c.status === 'draft').length || 0,
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200',
      orange: 'bg-orange-50 text-orange-600 border-orange-200'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className={`p-6 rounded-lg border-2 ${getColorClasses(metric.color)}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-75">{metric.title}</p>
                <p className="text-3xl font-bold mt-2">{metric.value}</p>
              </div>
              <div className="p-3 rounded-full bg-white bg-opacity-50">
                <metric.icon className="w-8 h-8" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {state.campaigns?.slice(0, 5).map(campaign => (
            <div key={campaign.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">{campaign.subject}</div>
                <div className="text-sm text-gray-600">{campaign.createdAt}</div>
              </div>
              <span className={`px-2 py-1 text-xs rounded ${
                campaign.status === 'sent' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {campaign.status}
              </span>
            </div>
          )) || (
            <p className="text-gray-500 text-center py-4">No campaigns yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;