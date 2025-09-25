export const EMAIL_SEGMENTS = {
  ALL: 'all',
  GENERAL: 'general',
  VIP: 'vip',
  TRIAL: 'trial'
};

export const CONTACT_STATUSES = {
  PROCESSING: 'processing',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

export const CAMPAIGN_STATUSES = {
  DRAFT: 'draft',
  SENDING: 'sending',
  SENT: 'sent',
  FAILED: 'failed'
};

export const WORKFLOW_STATUSES = {
  IDLE: 'idle',
  RUNNING: 'running',
  COMPLETED: 'completed',
  ERROR: 'error'
};

export const EMAIL_TEMPLATES = {
  PRODUCT_LAUNCH: {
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
  },
  WEEKLY_DIGEST: {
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
  },
  COMMISSION_BOOST: {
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
};

export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  NAME: /^[a-zA-Z\s]{2,50}$/,
  SUBJECT_LINE: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 100
  },
  EMAIL_CONTENT: {
    MIN_LENGTH: 50,
    MAX_LENGTH: 10000
  }
};

export const API_ENDPOINTS = {
  RESTACK: {
    BASE_URL: 'https://api.restack.io/v1',
    WORKFLOWS: '/workflows',
    STATUS: '/status'
  },
  SENDGRID: {
    SEND: 'https://api.sendgrid.com/v3/mail/send',
    STATS: 'https://api.sendgrid.com/v3/stats'
  }
};

export const DEFAULT_CONFIG = {
  FROM_EMAIL: 'marketing@jvzoo-marketers.com',
  FROM_NAME: 'JVZoo Marketers',
  REPLY_TO: 'support@jvzoo-marketers.com',
  UNSUBSCRIBE_URL: 'https://jvzoo-marketers.com/unsubscribe'
};