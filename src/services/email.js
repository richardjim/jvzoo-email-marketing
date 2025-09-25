import axios from 'axios';

class EmailService {
  constructor() {
    this.sendgridApiKey = process.env.REACT_APP_SENDGRID_API_KEY;
    this.fromEmail = process.env.REACT_APP_FROM_EMAIL || 'marketing@jvzoo-marketers.com';
    this.fromName = process.env.REACT_APP_FROM_NAME || 'JVZoo Marketers';
  }

  async sendViaSendGrid(campaignData) {
    if (!this.sendgridApiKey) {
      console.log('No SendGrid API key found, simulating email send');
      return this.mockSendEmail(campaignData);
    }

    const payload = {
      personalizations: campaignData.recipients.slice(0, 10).map(recipient => ({
        to: [{ email: recipient.email, name: recipient.name }],
        substitutions: {
          '-name-': recipient.name || 'Friend',
          '-email-': recipient.email,
          '-segment-': recipient.segment || 'general'
        }
      })),
      from: {
        email: this.fromEmail,
        name: this.fromName
      },
      reply_to: {
        email: this.fromEmail,
        name: this.fromName
      },
      subject: campaignData.subject,
      content: [
        {
          type: 'text/plain',
          value: this.processContent(campaignData.content)
        },
        {
          type: 'text/html',
          value: this.processContent(
            campaignData.htmlContent || this.textToHtml(campaignData.content)
          )
        }
      ],
      tracking_settings: {
        click_tracking: { 
          enable: true,
          enable_text: true 
        },
        open_tracking: { 
          enable: true,
          substitution_tag: '%open_track%'
        },
        subscription_tracking: {
          enable: true,
          text: 'Unsubscribe',
          html: '<a href="%unsubscribe_url%">Unsubscribe</a>'
        }
      },
      mail_settings: {
        bypass_list_management: {
          enable: false
        },
        footer: {
          enable: true,
          text: `\n\n---\n${this.fromName}\nYou received this email because you subscribed to our mailing list.\nTo unsubscribe, click here: %unsubscribe_url%`,
          html: `<div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 12px; color: #666;">
            <p>${this.fromName}<br>
            You received this email because you subscribed to our mailing list.<br>
            <a href="%unsubscribe_url%">Unsubscribe</a></p>
          </div>`
        }
      }
    };

    try {
      const response = await axios.post('https://api.sendgrid.com/v3/mail/send', payload, {
        headers: {
          'Authorization': `Bearer ${this.sendgridApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return { 
        success: true, 
        messageId: response.headers['x-message-id'] || `sg_${Date.now()}`,
        status: 'sent',
        recipientCount: campaignData.recipients.length
      };
    } catch (error) {
      console.error('SendGrid error:', error.response?.data || error.message);
      throw new Error(`SendGrid error: ${error.response?.data?.errors?.[0]?.message || error.message}`);
    }
  }

  async sendViaAWSSES(campaignData) {
    // AWS SES implementation would go here
    console.log('AWS SES not implemented yet, using mock');
    return this.mockSendEmail(campaignData);
  }

  async sendViaResend(campaignData) {
    // Resend implementation would go here
    console.log('Resend not implemented yet, using mock');
    return this.mockSendEmail(campaignData);
  }

  mockSendEmail(campaignData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          messageId: `mock_${Date.now()}`,
          status: 'sent',
          recipientCount: campaignData.recipients.length
        });
      }, 1000 + Math.random() * 2000);
    });
  }

  processContent(content) {
    return content
      .replace(/-name-/g, '{{name}}')
      .replace(/-email-/g, '{{email}}')
      .replace(/-segment-/g, '{{segment}}');
  }

  textToHtml(text) {
    return text
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/__(.*?)__/g, '<u>$1</u>')
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" style="color: #3b82f6;">$1</a>');
  }
}

export default new EmailService();