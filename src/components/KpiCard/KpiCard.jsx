import React from 'react';
import { ArrowUpRightIcon, ArrowDownRightIcon } from '../common/Icons';
import { Skeleton } from '../common/Skeleton';
import './KpiCard.css';

function Sparkline({ data, isPositive }) {
  if (!data || data.length < 2) return null;

  const width = 88;
  const height = 30;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const stroke = isPositive ? '#10b981' : '#ef4444';

  return (
    <svg
      className="nexus-kpi__sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function KpiCard({ metric, isLoading }) {
  if (isLoading) {
    return (
      <article className="surface-card nexus-kpi" aria-busy="true">
        <div className="nexus-kpi__top">
          <Skeleton width="96px" height="0.875rem" />
          <Skeleton width="54px" height="1.35rem" radius="999px" />
        </div>
        <div className="nexus-kpi__bottom">
          <div>
            <Skeleton width="120px" height="1.9rem" />
            <div style={{ marginTop: '0.5rem' }}>
              <Skeleton width="88px" height="0.75rem" />
            </div>
          </div>
          <Skeleton width="88px" height="30px" />
        </div>
      </article>
    );
  }

  const isPositive = metric.trend === 'up';

  return (
    <article className="surface-card nexus-kpi">
      <div className="nexus-kpi__top">
        <span className="nexus-kpi__label">{metric.label}</span>
        <span
          className={`nexus-kpi__delta ${
            isPositive ? 'nexus-kpi__delta--up' : 'nexus-kpi__delta--down'
          }`}
        >
          {isPositive ? <ArrowUpRightIcon /> : <ArrowDownRightIcon />}
          <span className="tabular-nums">{metric.delta}</span>
        </span>
      </div>

      <div className="nexus-kpi__bottom">
        <div>
          <div className="nexus-kpi__value tabular-nums">{metric.value}</div>
          <div className="nexus-kpi__comparison">{metric.comparison}</div>
        </div>
        <Sparkline data={metric.sparkline} isPositive={isPositive} />
      </div>
    </article>
  );
}
