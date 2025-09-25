import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  contacts: [],
  campaigns: [],
  workflowStatus: {
    contactValidation: 'idle',
    approvalProcess: 'idle',
    campaignExecution: 'idle'
  },
  config: {
    restackApiKey: process.env.REACT_APP_RESTACK_API_KEY || '',
    workflowUrl: process.env.REACT_APP_RESTACK_WORKFLOW_URL || 'https://api.restack.io/v1/workflows',
    emailService: process.env.REACT_APP_EMAIL_SERVICE || 'sendgrid',
    emailApiKey: process.env.REACT_APP_SENDGRID_API_KEY || '',
    fromEmail: process.env.REACT_APP_FROM_EMAIL || 'marketing@jvzoo-marketers.com',
    fromName: process.env.REACT_APP_FROM_NAME || 'JVZoo Marketers'
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_CONTACTS':
      return { ...state, contacts: action.payload };
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === action.payload.id ? { ...contact, ...action.payload } : contact
        )
      };
    case 'BULK_UPDATE_CONTACTS':
      return {
        ...state,
        contacts: state.contacts.map(contact => {
          const update = action.payload.find(u => u.id === contact.id);
          return update ? { ...contact, ...update } : contact;
        })
      };
    case 'SET_CAMPAIGNS':
      return { ...state, campaigns: action.payload };
    case 'ADD_CAMPAIGN':
      return { ...state, campaigns: [...state.campaigns, action.payload] };
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map(campaign =>
          campaign.id === action.payload.id ? { ...campaign, ...action.payload } : campaign
        )
      };
    case 'SET_WORKFLOW_STATUS':
      return { ...state, workflowStatus: { ...state.workflowStatus, ...action.payload } };
    case 'UPDATE_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize with sample data
  useEffect(() => {
    const sampleContacts = [
      { 
        id: 1, 
        email: 'john@jvzoo.com', 
        name: 'John Doe', 
        status: 'approved', 
        segment: 'vip', 
        uploadedAt: '2024-01-15',
        score: 85
      },
      { 
        id: 2, 
        email: 'jane.marketer@gmail.com', 
        name: 'Jane Smith', 
        status: 'pending', 
        segment: 'general', 
        uploadedAt: '2024-01-16',
        score: 72
      },
      { 
        id: 3, 
        email: 'affiliate@marketing.com', 
        name: 'Bob Wilson', 
        status: 'rejected', 
        segment: 'general', 
        uploadedAt: '2024-01-14',
        score: 45
      }
    ];
    
    const sampleCampaigns = [
      { 
        id: 1, 
        subject: 'New JVZoo Product Launch Alert!', 
        content: 'Exciting new product with high conversion rates...',
        status: 'sent', 
        recipients: 150, 
        opens: 45, 
        clicks: 12, 
        createdAt: '2024-01-10',
        segment: 'all'
      },
      { 
        id: 2, 
        subject: 'Exclusive Affiliate Commission Boost', 
        content: 'Limited time offer for VIP partners...',
        status: 'draft', 
        recipients: 0, 
        opens: 0, 
        clicks: 0, 
        createdAt: '2024-01-17',
        segment: 'vip'
      }
    ];

    dispatch({ type: 'SET_CONTACTS', payload: sampleContacts });
    dispatch({ type: 'SET_CAMPAIGNS', payload: sampleCampaigns });
  }, []);

  const value = {
    state,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}