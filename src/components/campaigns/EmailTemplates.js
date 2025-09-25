import React from 'react';
import { Mail, Zap, Gift } from 'lucide-react';

function EmailTemplates({ onSelectTemplate }) {
  const templates = [
    {
      id: 'productLaunch',
      name: 'Product Launch',
      icon: Zap,
      description: 'Announce new high-converting products',
      data: {
        subject: "🚀 New High-Converting Product Launch - [PRODUCT NAME]",
        content: `Hi -name-,

Exciting news! A new high-converting product just launched on JVZoo:

📈 Product: [PRODUCT NAME]
💰 Commission: Up to 75%
🎯 EPC: $2.45 (Gravity: 156)
🔥 Conversion Rate: 8.3%

Why promote this?
✅ Proven sales funnel
✅ High-quality traffic tools
✅ Dedicated affiliate support
✅ Bonus materials included

Get your affiliate link: [AFFILIATE LINK]

Questions? Reply to this email!

Best regards,
JVZoo Marketers Team`
      }
    },
    {
      id: 'weeklyDigest',
      name: 'Weekly Digest',
      icon: Mail,
      description: 'Top performing products summary',
      data: {
        subject: "📊 Weekly JVZoo Digest - Top Converting Products",
        content: `Hi -name-,

Here are this week's top performing products:

🥇 #1: [PRODUCT 1] - 12.4% conversion, $3.21 EPC
🥈 #2: [PRODUCT 2] - 9.8% conversion, $2.87 EPC  
🥉 #3: [PRODUCT 3] - 8.9% conversion, $2.45 EPC

💡 Pro Tip: Focus on products with consistent gravity scores above 100 for stable commissions.

Access your affiliate dashboard: [DASHBOARD LINK]

Happy promoting!
JVZoo Marketers`
      }
    },
    {
      id: 'commissionBoost',
      name: 'Commission Boost',
      icon: Gift,
      description: 'Special commission offers',
      data: {
        subject: "💰 Special Commission Boost - Limited Time",
        content: `Hi -name-,

We're offering an exclusive commission boost for our VIP affiliates!

🔥 LIMITED TIME OFFER:
- Extra 25% commission on all sales
- Valid for next 48 hours only
- Applies to all JVZoo products

Your special promo code: VIP25BOOST

How to claim:
1. Login to your affiliate account
2. Enter promo code at checkout
3. Start promoting immediately

This offer expires: [EXPIRY DATE]

Don't miss out on this opportunity!

Best regards,
JVZoo Marketers Team`
      }
    }
  ];

  return (
    <div className="bg-yellow-50 p-4 rounded-lg mb-6 border border-yellow-200">
      <h3 className="font-semibold mb-3 text-yellow-800 flex items-center">
        <Mail className="w-5 h-5 mr-2" />
        📧 JVZoo Email Templates
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {templates.map(template => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate && onSelectTemplate(template.data)}
            className="text-left p-3 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors border border-yellow-300"
          >
            <div className="flex items-start space-x-2 mb-2">
              <template.icon className="w-4 h-4 text-yellow-700 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-900">{template.name}</div>
                <div className="text-xs text-yellow-700">{template.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmailTemplates;