import React from 'react';
import './Badge.css';

const STATUS_VARIANTS = {
  Completed: 'success',
  Pending: 'warning',
  Refunded: 'neutral',
  Failed: 'danger',
};

export function Badge({ status, children }) {
  const variant = STATUS_VARIANTS[status] || 'neutral';
  return (
    <span className={`nexus-badge nexus-badge--${variant}`}>
      <span className="nexus-badge__dot" aria-hidden="true" />
      {children || status}
    </span>
  );
}
