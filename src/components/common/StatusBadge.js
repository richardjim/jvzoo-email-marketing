import React from 'react';
import { getStatusColor } from '../../utils/helpers';

function StatusBadge({ status, children }) {
  const colorClass = getStatusColor(status);
  
  return (
    <span className={colorClass}>
      {children || status}
    </span>
  );
}

export default StatusBadge;