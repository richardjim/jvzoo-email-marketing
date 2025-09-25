import axios from 'axios';

class RestackService {
  constructor() {
    this.baseURL = process.env.REACT_APP_RESTACK_WORKFLOW_URL || 'https://api.restack.io/v1/workflows';
    this.apiKey = process.env.REACT_APP_RESTACK_API_KEY;
  }

  getClient() {
    return axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });
  }

  async validateContacts(contacts) {
    if (!this.apiKey) {
      console.log('No Restack API key found, using mock validation');
      return this.mockValidateContacts(contacts);
    }

    try {
      const client = this.getClient();
      const response = await client.post('/validate-contacts', {
        contacts,
        timestamp: new Date().toISOString()
      });
      return response.data;
    } catch (error) {
      console.error('Restack validation error:', error.message);
      return this.mockValidateContacts(contacts);
    }
  }

  async sendCampaign(campaign, recipients, config) {
    if (!this.apiKey) {
      console.log('No Restack API key found, using mock campaign sending');
      return this.mockSendCampaign(campaign, recipients);
    }

    try {
      const client = this.getClient();
      const response = await client.post('/send-campaign', {
        campaign: {
          subject: campaign.subject,
          content: campaign.content,
          htmlContent: campaign.htmlContent
        },
        recipients: recipients.map(r => ({
          email: r.email,
          name: r.name,
          segment: r.segment
        })),
        config,
        timestamp: new Date().toISOString()
      });
      return response.data;
    } catch (error) {
      console.error('Restack campaign error:', error.message);
      return this.mockSendCampaign(campaign, recipients);
    }
  }

  async getWorkflowStatus(workflowId) {
    if (!this.apiKey || !workflowId) {
      return { status: 'completed', progress: 100 };
    }

    try {
      const client = this.getClient();
      const response = await client.get(`/status/${workflowId}`);
      return response.data;
    } catch (error) {
      console.error('Workflow status error:', error.message);
      return { status: 'completed', progress: 100 };
    }
  }

  // Mock methods for development and fallback
  mockValidateContacts(contacts) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          workflowId: `workflow_${Date.now()}`,
          validatedContacts: contacts.map(contact => ({
            ...contact,
            isValid: this.isValidEmail(contact.email) && !contact.email.includes('invalid'),
            score: this.calculateEmailScore(contact.email),
            validationTimestamp: new Date().toISOString()
          }))
        });
      }, 1500 + Math.random() * 2000);
    });
  }

  mockSendCampaign(campaign, recipients) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          workflowId: `campaign_${Date.now()}`,
          messageId: `msg_${Date.now()}`,
          recipients: recipients.length,
          estimatedDelivery: new Date(Date.now() + 300000).toISOString(),
          status: 'queued'
        });
      }, 2000 + Math.random() * 1000);
    });
  }

  // Utility methods
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  calculateEmailScore(email) {
    let score = 50; // Base score

    // Domain quality check
    const domain = email.split('@')[1];
    if (['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'].includes(domain)) {
      score += 20;
    } else if (domain && domain.includes('.')) {
      score += 15;
    }

    // Email format quality
    if (email.includes('+')) score -= 5;
    if (email.includes('test') || email.includes('spam')) score -= 20;
    if (email.includes('noreply') || email.includes('donotreply')) score -= 30;

    // Professional domain bonus
    if (domain && !['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'].includes(domain)) {
      score += 10;
    }

    return Math.max(0, Math.min(100, score + Math.random() * 20 - 10));
  }
}

export default new RestackService();