import React from 'react';
import { TIMEFRAMES } from '../../data/mockData';
import { MenuIcon, SearchIcon, RefreshIcon, BellIcon } from '../common/Icons';
import './Topbar.css';

export function Topbar({
  searchQuery,
  onSearchChange,
  timeframe,
  onTimeframeChange,
  onRefresh,
  isLoading,
  onOpenMobileMenu,
}) {
  return (
    <header className="nexus-topbar">
      <div className="nexus-topbar__left">
        <button
          type="button"
          className="nexus-topbar__menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>

        <div className="nexus-topbar__search">
          <span className="nexus-topbar__search-icon" aria-hidden="true">
            <SearchIcon />
          </span>
          <label htmlFor="global-dashboard-search" className="sr-only">
            Search transactions, customers, or plans
          </label>
          <input
            id="global-dashboard-search"
            type="search"
            className="nexus-topbar__search-input"
            placeholder="Search customers, companies, or IDs..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="nexus-topbar__right">
        <div className="nexus-topbar__timeframe" role="group" aria-label="Select timeframe">
          <label htmlFor="timeframe-select" className="sr-only">
            Timeframe
          </label>
          <select
            id="timeframe-select"
            className="nexus-topbar__select"
            value={timeframe}
            onChange={(e) => onTimeframeChange(e.target.value)}
          >
            {TIMEFRAMES.map((tf) => (
              <option key={tf.id} value={tf.id}>
                {tf.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="nexus-topbar__icon-btn"
          onClick={onRefresh}
          disabled={isLoading}
          aria-label="Refresh dashboard data"
          title="Refresh data"
        >
          <RefreshIcon spinning={isLoading} />
        </button>

        <button
          type="button"
          className="nexus-topbar__icon-btn nexus-topbar__notif-btn"
          aria-label="Notifications"
          title="Notifications"
        >
          <BellIcon />
          <span className="nexus-topbar__notif-dot" aria-hidden="true" />
        </button>

        <div className="nexus-topbar__user" title="Alex Rivera — VP of Growth">
          <div className="nexus-topbar__user-avatar" aria-hidden="true">
            AR
          </div>
          <div className="nexus-topbar__user-meta">
            <span className="nexus-topbar__user-name">Alex Rivera</span>
            <span className="nexus-topbar__user-role">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
