import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import ApiService from '../services/api';

export function useCampaigns() {
  const { state, dispatch } = useAppContext();

  const createCampaign = useCallback((campaignData) => {
    const approvedContacts = state.contacts.filter(c => c.status === 'approved');
    const segmentedContacts = campaignData.segment === 'all' 
      ? approvedContacts 
      : approvedContacts.filter(c => c.segment === campaignData.segment);

    const campaign = {
      id: Date.now(),
      ...campaignData,
      recipients: segmentedContacts.length,
      status: 'draft',
      opens: 0,
      clicks: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    dispatch({ type: 'ADD_CAMPAIGN', payload: campaign });
    return campaign;
  }, [state.contacts, dispatch]);

  const sendCampaign = useCallback(async (campaignId) => {
    const campaign = state.campaigns.find(c => c.id === campaignId);
    if (!campaign) {
      throw new Error('Campaign not found');
    }

    dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { campaignExecution: 'running' } });
    dispatch({ type: 'UPDATE_CAMPAIGN', payload: { id: campaignId, status: 'sending' } });

    try {
      const approvedContacts = state.contacts.filter(c => c.status === 'approved');
      const segmentedContacts = campaign.segment === 'all' 
        ? approvedContacts 
        : approvedContacts.filter(c => c.segment === campaign.segment);

      const result = await ApiService.executeCampaignWorkflow(
        campaign, 
        segmentedContacts, 
        state.config
      );

      if (result.success) {
        dispatch({ 
          type: 'UPDATE_CAMPAIGN', 
          payload: { 
            id: campaignId,
            status: 'sent',
            opens: Math.floor(Math.random() * segmentedContacts.length * 0.4),
            clicks: Math.floor(Math.random() * segmentedContacts.length * 0.1),
            messageId: result.messageId,
            sentAt: new Date().toISOString(),
            actualEmailsSent: result.actualEmailsSent
          }
        });

        dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { campaignExecution: 'completed' } });
        return result;
      } else {
        throw new Error('Campaign execution failed');
      }
    } catch (error) {
      console.error('Campaign send error:', error);
      dispatch({ 
        type: 'UPDATE_CAMPAIGN', 
        payload: { 
          id: campaignId, 
          status: 'failed', 
          error: error.message 
        }
      });
      dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { campaignExecution: 'error' } });
      throw error;
    }
  }, [state.campaigns, state.contacts, state.config, dispatch]);

  const duplicateCampaign = useCallback((campaignId) => {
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
      messageId: null,
      sentAt: null
    };

    dispatch({ type: 'ADD_CAMPAIGN', payload: duplicatedCampaign });
    return duplicatedCampaign;
  }, [state.campaigns, dispatch]);

  const previewCampaign = useCallback((campaignData) => {
    const approvedContacts = state.contacts.filter(c => c.status === 'approved');
    const segmentedContacts = campaignData.segment === 'all' 
      ? approvedContacts 
      : approvedContacts.filter(c => c.segment === campaignData.segment);

    const sampleContact = segmentedContacts[0] || { 
      name: 'John Doe', 
      email: 'john@example.com',
      segment: 'general'
    };
    
    const processContent = (content) => content
      .replace(/-name-/g, sampleContact.name)
      .replace(/-email-/g, sampleContact.email)
      .replace(/-segment-/g, sampleContact.segment);

    return {
      subject: campaignData.subject,
      content: processContent(campaignData.content),
      htmlContent: campaignData.htmlContent 
        ? processContent(campaignData.htmlContent)
        : processContent(campaignData.content).replace(/\n/g, '<br>'),
      recipient: sampleContact,
      recipientCount: segmentedContacts.length
    };
  }, [state.contacts]);

  return {
    campaigns: state.campaigns,
    createCampaign,
    sendCampaign,
    duplicateCampaign,
    previewCampaign
  };
}