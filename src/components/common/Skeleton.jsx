import React from 'react';
import './Skeleton.css';

export function Skeleton({ width = '100%', height = '1rem', radius = '6px', className = '' }) {
  return (
    <span
      className={`nexus-skeleton ${className}`}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}
