import React from 'react';
import { Users, CheckCircle, Mail, TrendingUp } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

function MetricsCards({ analytics }) {
  const { state } = useAppContext();
  
  const metrics = [
    {
      title: 'Total Contacts',
      value: state.contacts.length,
      icon: Users,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Approved Contacts',
      value: state.contacts.filter(c => c.status === 'approved').length,
      icon: CheckCircle,
      color: 'green',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Campaigns Sent',
      value: state.campaigns.filter(c => c.status === 'sent').length,
      icon: Mail,
      color: 'purple',
      change: '+3',
      changeType: 'positive'
    },
    {
      title: 'Avg. Open Rate',
      value: analytics ? `${analytics.averageOpenRate}%` : '0%',
      icon: TrendingUp,
      color: 'orange',
      change: '+2.1%',
      changeType: 'positive'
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div key={index} className={`p-6 rounded-lg border-2 ${getColorClasses(metric.color)}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-75">{metric.title}</p>
              <p className="text-3xl font-bold mt-2">{metric.value}</p>
              {metric.change && (
                <p className={`text-sm mt-2 ${
                  metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change} from last period
                </p>
              )}
            </div>
            <div className="p-3 rounded-full bg-white bg-opacity-50">
              <metric.icon className="w-8 h-8" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MetricsCards;