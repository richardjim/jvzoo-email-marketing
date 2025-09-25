import React, { useState } from 'react';
import { CheckCircle, XCircle, Download, Search } from 'lucide-react';
import { useContacts } from '../../hooks/useContacts';
import StatusBadge from '../common/StatusBadge';
import { formatDate, downloadCSV } from '../../utils/helpers';

function ContactTable() {
  const { contacts, approveContact, bulkApprove } = useContacts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSegment, setFilterSegment] = useState('all');

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || contact.status === filterStatus;
    const matchesSegment = filterSegment === 'all' || contact.segment === filterSegment;
    return matchesSearch && matchesStatus && matchesSegment;
  });

  const handleSelectContact = (contactId) => {
    setSelectedContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleSelectAll = () => {
    if (selectedContacts.length === filteredContacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(filteredContacts.map(c => c.id));
    }
  };

  const handleBulkAction = (action) => {
    if (selectedContacts.length === 0) return;
    bulkApprove(selectedContacts, action);
    setSelectedContacts([]);
  };

  const handleExportContacts = () => {
    const exportData = filteredContacts.map(contact => ({
      Email: contact.email,
      Name: contact.name,
      Segment: contact.segment,
      Status: contact.status,
      'Upload Date': contact.uploadedAt,
      Score: contact.score || 'N/A'
    }));
    
    downloadCSV(exportData, `contacts-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const getStatusCounts = () => {
    const counts = {
      all: contacts.length,
      approved: contacts.filter(c => c.status === 'approved').length,
      pending: contacts.filter(c => c.status === 'pending').length,
      rejected: contacts.filter(c => c.status === 'rejected').length,
      processing: contacts.filter(c => c.status === 'processing').length
    };
    return counts;
  };

  const statusCounts = getStatusCounts();
  const pendingContacts = selectedContacts.filter(id => {
    const contact = contacts.find(c => c.id === id);
    return contact && contact.status === 'pending';
  });

  return (
    <div>
      {/* Filters and Actions */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search contacts..."
                className="input-field pl-10"
              />
            </div>
          </div>
          
          <button
            onClick={handleExportContacts}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="select-field w-auto min-w-32"
          >
            <option value="all">All Status ({statusCounts.all})</option>
            <option value="approved">Approved ({statusCounts.approved})</option>
            <option value="pending">Pending ({statusCounts.pending})</option>
            <option value="rejected">Rejected ({statusCounts.rejected})</option>
            <option value="processing">Processing ({statusCounts.processing})</option>
          </select>
          
          <select
            value={filterSegment}
            onChange={(e) => setFilterSegment(e.target.value)}
            className="select-field w-auto min-w-32"
          >
            <option value="all">All Segments</option>
            <option value="general">General</option>
            <option value="vip">VIP</option>
            <option value="trial">Trial</option>
          </select>
        </div>
        
        {/* Bulk Actions */}
        {selectedContacts.length > 0 && (
          <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <span className="text-sm font-medium text-blue-900">
              {selectedContacts.length} contact{selectedContacts.length !== 1 ? 's' : ''} selected
            </span>
            {pendingContacts.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleBulkAction('approve')}
                  className="btn-success text-xs px-3 py-1"
                >
                  Approve {pendingContacts.length}
                </button>
                <button
                  onClick={() => handleBulkAction('reject')}
                  className="btn-danger text-xs px-3 py-1"
                >
                  Reject {pendingContacts.length}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contacts Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedContacts.length === filteredContacts.length && filteredContacts.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Contact</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Segment</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Score</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Upload Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredContacts.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                  No contacts found matching your criteria
                </td>
              </tr>
            ) : (
              filteredContacts.map(contact => (
                <tr key={contact.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => handleSelectContact(contact.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <div className="font-medium text-gray-900">{contact.name}</div>
                      <div className="text-sm text-gray-500">{contact.email}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {contact.segment}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={contact.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {contact.score ? Math.round(contact.score) : 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {formatDate(contact.uploadedAt)}
                  </td>
                  <td className="px-4 py-3">
                    {contact.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => approveContact(contact.id, 'approve')}
                          className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-100"
                          title="Approve Contact"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => approveContact(contact.id, 'reject')}
                          className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-100"
                          title="Reject Contact"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-sm text-gray-600 text-center">
        Showing {filteredContacts.length} of {contacts.length} contacts
      </div>
    </div>
  );
}

export default ContactTable;