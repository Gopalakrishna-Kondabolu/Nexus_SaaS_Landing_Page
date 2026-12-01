import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Topbar } from './components/Topbar/Topbar';
import { KpiCard } from './components/KpiCard/KpiCard';
import { RevenueChart } from './components/Analytics/RevenueChart';
import { ChannelChart } from './components/Analytics/ChannelChart';
import { TransactionsTable } from './components/TransactionsTable/TransactionsTable';
import { Badge } from './components/common/Badge';
import { useSimulatedLoading } from './hooks/useSimulatedLoading';
import {
  KPI_DATA_BY_TIMEFRAME,
  REVENUE_SERIES_BY_TIMEFRAME,
  CHANNEL_BREAKDOWN,
  PLAN_DISTRIBUTION,
  TRANSACTIONS,
  TIMEFRAMES,
} from './data/mockData';

const PAGE_TITLES = {
  overview: {
    title: 'Executive Overview',
    subtitle: 'Monitor recurring revenue, active user growth, and recent billing activity.',
  },
  analytics: {
    title: 'Revenue & Channel Analytics',
    subtitle: 'Deep dive into growth trajectories, targets, and acquisition mix.',
  },
  transactions: {
    title: 'Transactions & Billing',
    subtitle: 'Search, filter, sort, and export customer payment records.',
  },
  customers: {
    title: 'Customer Accounts',
    subtitle: 'Active organizations and subscription plans across Nexus Cloud.',
  },
  settings: {
    title: 'Workspace Settings',
    subtitle: 'Configure reporting preferences and alert thresholds.',
  },
};

export default function App() {
  const [activeNav, setActiveNav] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeframe, setTimeframe] = useState('30d');
  const [globalSearch, setGlobalSearch] = useState('');
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [churnAlert, setChurnAlert] = useState(true);

  const { isLoading, triggerLoading } = useSimulatedLoading(450);

  const kpis = KPI_DATA_BY_TIMEFRAME[timeframe] || KPI_DATA_BY_TIMEFRAME['30d'];
  const revenueSeries =
    REVENUE_SERIES_BY_TIMEFRAME[timeframe] || REVENUE_SERIES_BY_TIMEFRAME['30d'];
  const activeTimeframeLabel =
    TIMEFRAMES.find((t) => t.id === timeframe)?.label || 'Last 30 days';

  const handleTimeframeChange = (nextTf) => {
    setTimeframe(nextTf);
    triggerLoading(350);
  };

  const handleRefresh = () => {
    triggerLoading(450);
  };

  const pageMeta = PAGE_TITLES[activeNav] || PAGE_TITLES.overview;

  return (
    <div className="app-shell">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="app-main">
        <Topbar
          searchQuery={globalSearch}
          onSearchChange={setGlobalSearch}
          timeframe={timeframe}
          onTimeframeChange={handleTimeframeChange}
          onRefresh={handleRefresh}
          isLoading={isLoading}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="app-content">
          <div className="page-header">
            <div>
              <h1 className="page-title">{pageMeta.title}</h1>
              <p className="page-subtitle">{pageMeta.subtitle}</p>
            </div>
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              Reporting Window: <strong>{activeTimeframeLabel}</strong>
            </span>
          </div>

          {activeNav === 'overview' && (
            <>
              <section className="kpi-grid" aria-label="Key performance indicators">
                {kpis.map((metric) => (
                  <KpiCard key={metric.id} metric={metric} isLoading={isLoading} />
                ))}
              </section>

              <div className="analytics-grid">
                <RevenueChart data={revenueSeries} isLoading={isLoading} />
                <ChannelChart channels={CHANNEL_BREAKDOWN} isLoading={isLoading} />
              </div>

              <TransactionsTable
                transactions={TRANSACTIONS}
                globalSearch={globalSearch}
                onClearGlobalSearch={() => setGlobalSearch('')}
                isLoading={isLoading}
              />
            </>
          )}

          {activeNav === 'analytics' && (
            <>
              <div className="analytics-grid">
                <RevenueChart data={revenueSeries} isLoading={isLoading} />
                <ChannelChart channels={CHANNEL_BREAKDOWN} isLoading={isLoading} />
              </div>

              <section className="surface-card" style={{ padding: 'var(--space-5)' }}>
                <h2 style={{ margin: 0, fontSize: '1.025rem', fontWeight: 600 }}>
                  Subscription Tier Breakdown
                </h2>
                <p
                  style={{
                    margin: '0.2rem 0 1rem',
                    fontSize: '0.825rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Monthly recurring revenue and account distribution by plan
                </p>
                <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
                  {PLAN_DISTRIBUTION.map((tier) => (
                    <div
                      key={tier.plan}
                      style={{
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-app)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600 }}>{tier.plan}</span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--status-success-text)' }}>
                          {tier.growth}
                        </span>
                      </div>
                      <div className="tabular-nums" style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.5rem' }}>
                        {tier.mrr}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {tier.accounts.toLocaleString()} active accounts
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeNav === 'transactions' && (
            <TransactionsTable
              transactions={TRANSACTIONS}
              globalSearch={globalSearch}
              onClearGlobalSearch={() => setGlobalSearch('')}
              isLoading={isLoading}
            />
          )}

          {activeNav === 'customers' && (
            <section className="surface-card" style={{ padding: 'var(--space-5)' }}>
              <div className="nexus-table-scroll">
                <table className="nexus-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Company</th>
                      <th>Email</th>
                      <th>Current Plan</th>
                      <th>Latest Status</th>
                      <th>Last Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRANSACTIONS.filter((t) => {
                      const q = globalSearch.trim().toLowerCase();
                      return (
                        !q ||
                        t.customer.toLowerCase().includes(q) ||
                        t.company.toLowerCase().includes(q) ||
                        t.email.toLowerCase().includes(q)
                      );
                    }).map((t) => (
                      <tr key={t.id}>
                        <td style={{ fontWeight: 600 }}>{t.customer}</td>
                        <td>{t.company}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{t.email}</td>
                        <td>
                          <span className="nexus-plan-pill">{t.plan}</span>
                        </td>
                        <td>
                          <Badge status={t.status} />
                        </td>
                        <td className="tabular-nums" style={{ fontWeight: 600 }}>
                          ${t.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeNav === 'settings' && (
            <section
              className="surface-card"
              style={{
                padding: 'var(--space-6)',
                maxWidth: '640px',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-5)',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>
                  Notifications & Reporting
                </h2>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Manage automated executive summaries and anomaly alerts for Nexus Cloud.
                </p>
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Weekly Executive Digest</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Send Monday morning MRR & conversion summaries to workspace admins
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                />
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Failed Payment Alerts</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Notify billing owners immediately when Enterprise invoices fail
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={churnAlert}
                  onChange={(e) => setChurnAlert(e.target.checked)}
                />
              </label>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
