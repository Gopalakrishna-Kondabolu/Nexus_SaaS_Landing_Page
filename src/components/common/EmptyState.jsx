import React from 'react';
import { SearchIcon } from './Icons';
import './EmptyState.css';

export function EmptyState({
  title = 'No matching results',
  description = 'Try adjusting your search query or clearing active filters.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="nexus-empty" role="status" aria-live="polite">
      <div className="nexus-empty__icon" aria-hidden="true">
        <SearchIcon />
      </div>
      <h3 className="nexus-empty__title">{title}</h3>
      <p className="nexus-empty__description">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="nexus-empty__button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
