import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';

export function useWorkflow() {
  const { state, dispatch } = useAppContext();

  const setWorkflowStatus = useCallback((statusUpdates) => {
    dispatch({ type: 'SET_WORKFLOW_STATUS', payload: statusUpdates });
  }, [dispatch]);

  const resetWorkflowStatus = useCallback(() => {
    dispatch({ 
      type: 'SET_WORKFLOW_STATUS', 
      payload: {
        contactValidation: 'idle',
        approvalProcess: 'idle',
        campaignExecution: 'idle'
      }
    });
  }, [dispatch]);

  const isAnyWorkflowRunning = useCallback(() => {
    return Object.values(state.workflowStatus).some(status => status === 'running');
  }, [state.workflowStatus]);

  const getWorkflowProgress = useCallback(() => {
    const statuses = Object.values(state.workflowStatus);
    const completedCount = statuses.filter(status => status === 'completed').length;
    const totalCount = statuses.length;
    return (completedCount / totalCount) * 100;
  }, [state.workflowStatus]);

  return {
    workflowStatus: state.workflowStatus,
    setWorkflowStatus,
    resetWorkflowStatus,
    isAnyWorkflowRunning: isAnyWorkflowRunning(),
    workflowProgress: getWorkflowProgress()
  };
}