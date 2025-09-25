import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import ApiService from '../services/api';

export function useContacts() {
  const { state, dispatch } = useAppContext();

  const processContacts = useCallback(async (contactsToProcess) => {
    dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { contactValidation: 'running' } });
    
    try {
      const result = await ApiService.processContactWorkflow(contactsToProcess);
      
      dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { contactValidation: 'completed' } });
      
      if (result.success) {
        dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { approvalProcess: 'running' } });
        
        // Simulate approval process delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        dispatch({ type: 'SET_WORKFLOW_STATUS', payload: { approvalProcess: 'completed' } });
        
        return result.validatedContacts.map(contact => ({
          ...contact,
          status: contact.isValid && contact.score > 50 ? 'approved' : 'pending'
        }));
      }
      
      throw new Error('Validation workflow failed');
    } catch (error) {
      console.error('Contact processing error:', error);
      dispatch({ 
        type: 'SET_WORKFLOW_STATUS', 
        payload: { 
          contactValidation: 'error',
          approvalProcess: 'error'
        }
      });
      // Return contacts with pending status as fallback
      return contactsToProcess.map(contact => ({ ...contact, status: 'pending' }));
    }
  }, [dispatch]);

  const addContacts = useCallback(async (contactsData) => {
    const contacts = contactsData.map((contactData, index) => ({
      id: Date.now() + index,
      ...contactData,
      status: 'processing',
      uploadedAt: new Date().toISOString().split('T')[0]
    }));

    // Add contacts to state immediately
    contacts.forEach(contact => {
      dispatch({ type: 'ADD_CONTACT', payload: contact });
    });

    // Process through workflow
    const processedContacts = await processContacts(contacts);
    
    // Update contacts with processed results
    const updates = processedContacts.map(contact => ({
      id: contact.id,
      ...contact
    }));
    
    dispatch({ type: 'BULK_UPDATE_CONTACTS', payload: updates });

    return processedContacts;
  }, [dispatch, processContacts]);

  const addSingleContact = useCallback(async (contactData) => {
    return addContacts([contactData]);
  }, [addContacts]);

  const approveContact = useCallback((contactId, action) => {
    dispatch({ 
      type: 'UPDATE_CONTACT', 
      payload: { 
        id: contactId, 
        status: action === 'approve' ? 'approved' : 'rejected',
        approvedAt: new Date().toISOString()
      }
    });
  }, [dispatch]);

  const bulkApprove = useCallback((contactIds, action) => {
    const updates = contactIds.map(id => ({
      id,
      status: action === 'approve' ? 'approved' : 'rejected',
      approvedAt: new Date().toISOString()
    }));
    dispatch({ type: 'BULK_UPDATE_CONTACTS', payload: updates });
  }, [dispatch]);

  return {
    contacts: state.contacts,
    processContacts,
    addContacts,
    addSingleContact,
    approveContact,
    bulkApprove
  };
}