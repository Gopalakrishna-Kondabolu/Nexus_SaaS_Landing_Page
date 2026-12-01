import React, { useState } from 'react';
import { Skeleton } from '../common/Skeleton';
import './Analytics.css';

export function ChannelChart({ channels, isLoading }) {
  const [hoveredId, setHoveredId] = useState(null);

  if (isLoading) {
    return (
      <section className="surface-card nexus-chart-card" aria-busy="true">
        <div>
          <Skeleton width="150px" height="1.15rem" />
          <div style={{ marginTop: '0.4rem' }}>
            <Skeleton width="190px" height="0.85rem" />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem 0' }}>
          <Skeleton width="160px" height="160px" radius="50%" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <Skeleton width="100%" height="26px" />
          <Skeleton width="100%" height="26px" />
          <Skeleton width="100%" height="26px" />
        </div>
      </section>
    );
  }

  const size = 168;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const activeChannel = channels.find((c) => c.id === hoveredId);

  return (
    <section className="surface-card nexus-chart-card" aria-label="Acquisition channels">
      <div>
        <h2 className="nexus-chart-card__title">Acquisition Channels</h2>
        <p className="nexus-chart-card__subtitle">Revenue share by traffic source</p>
      </div>

      <div className="nexus-channel__body">
        <div className="nexus-donut-wrap">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label="Donut chart of revenue share by acquisition channel"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#f1f5f9"
              strokeWidth={strokeWidth}
            />
            {channels.map((channel) => {
              const dashLength = (channel.share / 100) * circumference;
              const dashOffset = -(cumulativePercent / 100) * circumference;
              cumulativePercent += channel.share;
              const isActive = hoveredId === channel.id;

              return (
                <circle
                  key={channel.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={channel.color}
                  strokeWidth={isActive ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                  strokeDashoffset={dashOffset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{
                    cursor: 'pointer',
                    transition: 'stroke-width 150ms ease, opacity 150ms ease',
                    opacity: hoveredId && !isActive ? 0.55 : 1,
                  }}
                  onMouseEnter={() => setHoveredId(channel.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}
          </svg>

          <div className="nexus-donut-center">
            <span className="nexus-donut-center__value tabular-nums">
              {activeChannel ? `${activeChannel.share}%` : '100%'}
            </span>
            <span className="nexus-donut-center__label">
              {activeChannel ? activeChannel.name : 'Total Mix'}
            </span>
          </div>
        </div>

        <ul className="nexus-channel-list">
          {channels.map((channel) => (
            <li
              key={channel.id}
              className={`nexus-channel-item ${hoveredId === channel.id ? 'is-active' : ''}`}
              onMouseEnter={() => setHoveredId(channel.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="nexus-channel-item__left">
                <span
                  className="nexus-channel-item__dot"
                  style={{ backgroundColor: channel.color }}
                  aria-hidden="true"
                />
                <span>{channel.name}</span>
              </div>
              <div className="nexus-channel-item__right tabular-nums">
                <span className="nexus-channel-item__rev">{channel.revenue}</span>
                <span className="nexus-channel-item__share">{channel.share}%</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
