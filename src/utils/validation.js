import { validateEmail, validateName, validateSubjectLine, validateEmailContent } from './helpers';

export const validateContact = (contact) => {
  const errors = {};

  if (!contact.email || !validateEmail(contact.email)) {
    errors.email = 'Valid email address is required';
  }

  if (!contact.name || !validateName(contact.name)) {
    errors.name = 'Name must be 2-50 characters and contain only letters and spaces';
  }

  if (!contact.segment) {
    errors.segment = 'Segment selection is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateCampaign = (campaign) => {
  const errors = {};

  if (!campaign.subject || !validateSubjectLine(campaign.subject)) {
    errors.subject = 'Subject line must be 10-100 characters long';
  }

  if (!campaign.content || !validateEmailContent(campaign.content)) {
    errors.content = 'Email content must be 50-10,000 characters long';
  }

  if (!campaign.segment) {
    errors.segment = 'Target segment is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateBulkUpload = (csvText) => {
  const errors = [];
  const validContacts = [];

  if (!csvText.trim()) {
    return {
      isValid: false,
      errors: ['CSV data is required'],
      validContacts: []
    };
  }

  const lines = csvText.trim().split('\n');
  
  if (lines.length === 0) {
    return {
      isValid: false,
      errors: ['No data found in CSV'],
      validContacts: []
    };
  }

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const [email, name, segment] = line.split(',').map(item => item.trim());
    
    if (!email) {
      errors.push(`Line ${lineNumber}: Email is required`);
      return;
    }

    if (!validateEmail(email)) {
      errors.push(`Line ${lineNumber}: Invalid email format`);
      return;
    }

    const contact = {
      email,
      name: name || `User ${lineNumber}`,
      segment: segment || 'general'
    };

    const contactValidation = validateContact(contact);
    if (!contactValidation.isValid) {
      Object.values(contactValidation.errors).forEach(error => {
        errors.push(`Line ${lineNumber}: ${error}`);
      });
    } else {
      validContacts.push(contact);
    }
  });

  return {
    isValid: errors.length === 0 && validContacts.length > 0,
    errors,
    validContacts
  };
};

export const validateConfig = (config) => {
  const errors = {};

  if (!config.fromEmail || !validateEmail(config.fromEmail)) {
    errors.fromEmail = 'Valid from email is required';
  }

  if (!config.fromName || config.fromName.trim().length < 2) {
    errors.fromName = 'From name must be at least 2 characters';
  }

  if (config.restackApiKey && config.restackApiKey.length < 10) {
    errors.restackApiKey = 'Restack API key appears to be invalid';
  }

  if (config.emailApiKey && config.emailApiKey.length < 10) {
    errors.emailApiKey = 'Email service API key appears to be invalid';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};