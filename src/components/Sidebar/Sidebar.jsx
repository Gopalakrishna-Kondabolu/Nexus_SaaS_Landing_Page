import React from 'react';
import {
  NexusLogo,
  DashboardIcon,
  AnalyticsIcon,
  TransactionsIcon,
  CustomersIcon,
  SettingsIcon,
  ChevronLeftIcon,
  CloseIcon,
} from '../common/Icons';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: DashboardIcon },
  { id: 'analytics', label: 'Analytics', icon: AnalyticsIcon },
  { id: 'transactions', label: 'Transactions', icon: TransactionsIcon },
  { id: 'customers', label: 'Customers', icon: CustomersIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

export function Sidebar({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="nexus-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`nexus-sidebar ${collapsed ? 'is-collapsed' : ''} ${
          mobileOpen ? 'is-mobile-open' : ''
        }`}
        aria-label="Primary navigation"
      >
        <div className="nexus-sidebar__header">
          <div className="nexus-sidebar__brand">
            <NexusLogo size={30} />
            {!collapsed && (
              <div className="nexus-sidebar__brand-text">
                <span className="nexus-sidebar__brand-name">Nexus</span>
                <span className="nexus-sidebar__brand-tag">Analytics</span>
              </div>
            )}
          </div>

          <button
            type="button"
            className="nexus-sidebar__collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeftIcon />
          </button>

          <button
            type="button"
            className="nexus-sidebar__mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="nexus-sidebar__nav">
          <ul className="nexus-sidebar__list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nexus-sidebar__link ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      onSelectNav(item.id);
                      onCloseMobile();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    title={collapsed ? item.label : undefined}
                  >
                    <span className="nexus-sidebar__icon">
                      <Icon />
                    </span>
                    {!collapsed && (
                      <span className="nexus-sidebar__label">{item.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nexus-sidebar__footer">
          <div className="nexus-sidebar__workspace">
            <div className="nexus-sidebar__avatar" aria-hidden="true">
              NX
            </div>
            {!collapsed && (
              <div className="nexus-sidebar__workspace-info">
                <span className="nexus-sidebar__workspace-name">Nexus Cloud</span>
                <span className="nexus-sidebar__workspace-plan">Enterprise Plan</span>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
