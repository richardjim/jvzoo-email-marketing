import React from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { useWorkflow } from '../../hooks/useWorkflow';

function WorkflowStatus() {
  const { workflowStatus, workflowProgress } = useWorkflow();

  const getWorkflowStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return <Clock className="w-4 h-4 animate-spin text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-300" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'running': return 'In Progress';
      case 'completed': return 'Completed';
      case 'error': return 'Failed';
      default: return 'Waiting';
    }
  };

  const workflows = [
    { key: 'contactValidation', label: 'Contact Validation' },
    { key: 'approvalProcess', label: 'Approval Process' },
    { key: 'campaignExecution', label: 'Campaign Execution' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Restack Workflow Status</h2>
        {workflowProgress > 0 && workflowProgress < 100 && (
          <div className="text-sm text-gray-600">
            Progress: {workflowProgress.toFixed(0)}%
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {workflows.map(workflow => {
          const status = workflowStatus[workflow.key];
          return (
            <div 
              key={workflow.key}
              className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                status === 'running' ? 'border-blue-200 bg-blue-50' :
                status === 'completed' ? 'border-green-200 bg-green-50' :
                status === 'error' ? 'border-red-200 bg-red-50' :
                'border-gray-200 bg-gray-50'
              }`}
            >
              {getWorkflowStatusIcon(status)}
              <div className="flex-1">
                <div className="font-medium text-sm">{workflow.label}</div>
                <div className="text-xs text-gray-600">{getStatusText(status)}</div>
              </div>
            </div>
          );
        })}
      </div>
      
      {workflowProgress > 0 && workflowProgress < 100 && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${workflowProgress}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkflowStatus;