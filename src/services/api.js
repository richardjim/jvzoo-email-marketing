import RestackService from './restack';
import EmailService from './email';

class ApiService {
  constructor() {
    this.restack = RestackService;
    this.email = EmailService;
  }

  async processContactWorkflow(contacts) {
    try {
      const result = await this.restack.validateContacts(contacts);
      return result;
    } catch (error) {
      console.error('Contact workflow error:', error);
      throw error;
    }
  }

  async executeCampaignWorkflow(campaign, recipients, config) {
    try {
      // Step 1: Execute Restack workflow
      const workflowResult = await this.restack.sendCampaign(campaign, recipients, config);
      
      // Step 2: Send actual emails (limited batch for demo)
      let emailResult = null;
      if (config.emailApiKey && recipients.length > 0) {
        try {
          emailResult = await this.email.sendViaSendGrid({
            ...campaign,
            recipients: recipients.slice(0, 5) // Limit for demo/free tier
          });
        } catch (emailError) {
          console.warn('Email sending failed, but workflow completed:', emailError);
        }
      }

      return {
        ...workflowResult,
        emailResult,
        totalRecipients: recipients.length,
        actualEmailsSent: emailResult ? Math.min(5, recipients.length) : 0
      };
    } catch (error) {
      console.error('Campaign workflow error:', error);
      throw error;
    }
  }

  async getAnalytics(timeRange = '30d') {
    // Mock analytics data
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          totalContacts: 1250,
          approvedContacts: 982,
          campaignsSent: 15,
          totalOpens: 3421,
          totalClicks: 892,
          averageOpenRate: 28.5,
          averageClickRate: 7.2,
          recentActivity: [
            { date: '2024-01-17', opens: 145, clicks: 32 },
            { date: '2024-01-16', opens: 198, clicks: 45 },
            { date: '2024-01-15', opens: 167, clicks: 38 }
          ]
        });
      }, 500);
    });
  }
}

export default new ApiService();