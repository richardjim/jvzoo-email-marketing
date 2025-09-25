import React from 'react';
import BulkUpload from './BulkUpload';
import SingleContactForm from './SingleContactForm';
import ContactTable from './ContactTable';

function ContactManager() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <BulkUpload />
        <SingleContactForm />
      </div>
      <ContactTable />
    </div>
  );
}

export default ContactManager;