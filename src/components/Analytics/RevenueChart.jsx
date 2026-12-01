import React, { useState } from 'react';
import { Skeleton } from '../common/Skeleton';
import './Analytics.css';

function formatCurrency(val) {
  if (val >= 1000) {
    return `$${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k`;
  }
  return `$${val}`;
}

export function RevenueChart({ data, isLoading }) {
  const [metric, setMetric] = useState('revenue');
  const [activeIndex, setActiveIndex] = useState(null);

  if (isLoading) {
    return (
      <section className="surface-card nexus-chart-card" aria-busy="true">
        <div className="nexus-chart-card__header">
          <div>
            <Skeleton width="170px" height="1.15rem" />
            <div style={{ marginTop: '0.4rem' }}>
              <Skeleton width="220px" height="0.85rem" />
            </div>
          </div>
          <Skeleton width="144px" height="32px" radius="10px" />
        </div>
        <Skeleton width="100%" height="240px" radius="10px" />
      </section>
    );
  }

  const svgWidth = 680;
  const svgHeight = 250;
  const pad = { top: 20, right: 20, bottom: 32, left: 52 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const values = data.map((d) => d[metric]);
  const targets = metric === 'revenue' ? data.map((d) => d.target) : [];
  const rawMax = Math.max(...values, ...(targets.length ? targets : [0]));
  const maxVal = rawMax * 1.12 || 10;

  const xFor = (idx) =>
    pad.left + (data.length > 1 ? (idx / (data.length - 1)) * plotW : plotW / 2);
  const yFor = (val) => pad.top + plotH - (val / maxVal) * plotH;

  const linePoints = data.map((d, i) => `${xFor(i).toFixed(1)},${yFor(d[metric]).toFixed(1)}`).join(' ');
  const areaPath = [
    `M ${xFor(0).toFixed(1)},${(pad.top + plotH).toFixed(1)}`,
    ...data.map((d, i) => `L ${xFor(i).toFixed(1)},${yFor(d[metric]).toFixed(1)}`),
    `L ${xFor(data.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)}`,
    'Z',
  ].join(' ');

  const targetPoints =
    metric === 'revenue'
      ? data.map((d, i) => `${xFor(i).toFixed(1)},${yFor(d.target).toFixed(1)}`).join(' ')
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => maxVal * t);
  const activePoint = activeIndex !== null ? data[activeIndex] : null;

  return (
    <section className="surface-card nexus-chart-card" aria-label="Revenue and order performance">
      <div className="nexus-chart-card__header">
        <div>
          <h2 className="nexus-chart-card__title">Performance Overview</h2>
          <p className="nexus-chart-card__subtitle">
            {metric === 'revenue'
              ? 'Gross recurring revenue compared against period target'
              : 'Completed subscription & upgrade orders over time'}
          </p>
        </div>

        <div className="nexus-segmented" role="tablist" aria-label="Chart metric">
          <button
            type="button"
            role="tab"
            aria-selected={metric === 'revenue'}
            className={`nexus-segmented__btn ${metric === 'revenue' ? 'is-active' : ''}`}
            onClick={() => setMetric('revenue')}
          >
            Revenue
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={metric === 'orders'}
            className={`nexus-segmented__btn ${metric === 'orders' ? 'is-active' : ''}`}
            onClick={() => setMetric('orders')}
          >
            Orders
          </button>
        </div>
      </div>

      <div className="nexus-revenue-chart__wrap">
        {activePoint && (
          <div className="nexus-chart-tooltip" role="status">
            <div className="nexus-chart-tooltip__label">{activePoint.label}</div>
            <div className="nexus-chart-tooltip__row">
              <span>{metric === 'revenue' ? 'Revenue' : 'Orders'}</span>
              <strong className="tabular-nums">
                {metric === 'revenue'
                  ? `$${activePoint.revenue.toLocaleString()}`
                  : activePoint.orders.toLocaleString()}
              </strong>
            </div>
            {metric === 'revenue' && (
              <div className="nexus-chart-tooltip__row">
                <span>Target</span>
                <span className="tabular-nums">${activePoint.target.toLocaleString()}</span>
              </div>
            )}
          </div>
        )}

        <svg
          className="nexus-revenue-chart__svg"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={`Line chart of ${metric} across ${data.length} periods`}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <defs>
            <linearGradient id="nexusAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {yTicks.map((tickVal, idx) => {
            const y = yFor(tickVal);
            return (
              <g key={idx}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={svgWidth - pad.right}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray={idx === 0 ? undefined : '4 4'}
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="#64748b"
                  className="tabular-nums"
                >
                  {metric === 'revenue' ? formatCurrency(Math.round(tickVal)) : Math.round(tickVal)}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#nexusAreaGrad)" />

          {metric === 'revenue' && targetPoints && (
            <polyline
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="5 5"
              points={targetPoints}
            />
          )}

          <polyline
            fill="none"
            stroke="#4f46e5"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={linePoints}
          />

          {data.map((d, i) => {
            const cx = xFor(i);
            const cy = yFor(d[metric]);
            const isHovered = activeIndex === i;

            return (
              <g key={d.label}>
                <text
                  x={cx}
                  y={svgHeight - 8}
                  textAnchor="middle"
                  fontSize="11.5"
                  fill={isHovered ? '#0f172a' : '#64748b'}
                  fontWeight={isHovered ? '600' : '400'}
                >
                  {d.label}
                </text>

                {isHovered && (
                  <line
                    x1={cx}
                    y1={pad.top}
                    x2={cx}
                    y2={pad.top + plotH}
                    stroke="#c7d2fe"
                    strokeWidth="1.5"
                  />
                )}

                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 6 : 4}
                  fill="#ffffff"
                  stroke="#4f46e5"
                  strokeWidth={isHovered ? 3 : 2.2}
                  style={{ cursor: 'pointer', transition: 'r 120ms ease' }}
                  tabIndex={0}
                  aria-label={`${d.label}: ${
                    metric === 'revenue'
                      ? `$${d.revenue.toLocaleString()}`
                      : `${d.orders.toLocaleString()} orders`
                  }`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onBlur={() => setActiveIndex(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="nexus-revenue-chart__legend">
        <span className="nexus-legend-item">
          <span className="nexus-legend-swatch" style={{ backgroundColor: '#4f46e5' }} />
          {metric === 'revenue' ? 'Actual Revenue' : 'Completed Orders'}
        </span>
        {metric === 'revenue' && (
          <span className="nexus-legend-item">
            <span className="nexus-legend-swatch--dashed" />
            Target Benchmark
          </span>
        )}
      </div>
    </section>
  );
}
