import React, { useState, useMemo } from 'react';
import { Badge } from '../common/Badge';
import { EmptyState } from '../common/EmptyState';
import { Skeleton } from '../common/Skeleton';
import { SearchIcon, DownloadIcon } from '../common/Icons';
import './TransactionsTable.css';

const STATUS_OPTIONS = ['All', 'Completed', 'Pending', 'Refunded', 'Failed'];
const PLAN_OPTIONS = ['All', 'Enterprise', 'Growth', 'Starter'];
const PAGE_SIZE = 6;

export function TransactionsTable({
  transactions,
  globalSearch,
  onClearGlobalSearch,
  isLoading,
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [planFilter, setPlanFilter] = useState('All');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    const result = transactions.filter((txn) => {
      const matchesStatus = statusFilter === 'All' || txn.status === statusFilter;
      const matchesPlan = planFilter === 'All' || txn.plan === planFilter;
      const matchesQuery =
        !combinedSearch ||
        txn.id.toLowerCase().includes(combinedSearch) ||
        txn.customer.toLowerCase().includes(combinedSearch) ||
        txn.company.toLowerCase().includes(combinedSearch) ||
        txn.email.toLowerCase().includes(combinedSearch);

      return matchesStatus && matchesPlan && matchesQuery;
    });

    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'amount') {
        cmp = a.amount - b.amount;
      } else if (sortField === 'customer') {
        cmp = a.customer.localeCompare(b.customer);
      } else {
        cmp = a.date.localeCompare(b.date);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, statusFilter, planFilter, combinedSearch, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
    setPage(1);
  };

  const handleResetFilters = () => {
    setLocalSearch('');
    setStatusFilter('All');
    setPlanFilter('All');
    setPage(1);
    if (onClearGlobalSearch) onClearGlobalSearch();
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Customer', 'Company', 'Plan', 'Amount', 'Status', 'Date'];
    const rows = filtered.map((t) => [
      t.id,
      `"${t.customer}"`,
      `"${t.company}"`,
      t.plan,
      t.amount,
      t.status,
      t.date,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="surface-card nexus-table-card" aria-label="Recent transactions">
      <div className="nexus-table-card__header">
        <div>
          <h2 className="nexus-table-card__title">Recent Transactions</h2>
          <p className="nexus-table-card__subtitle">
            Real-time billing events, upgrades, and invoice settlements
          </p>
        </div>

        <div className="nexus-table-controls">
          <div className="nexus-table-search">
            <span className="nexus-table-search__icon" aria-hidden="true">
              <SearchIcon />
            </span>
            <label htmlFor="table-search-input" className="sr-only">
              Filter transactions
            </label>
            <input
              id="table-search-input"
              type="search"
              className="nexus-table-search__input"
              placeholder="Filter by customer or ID..."
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <label htmlFor="status-filter" className="sr-only">
            Filter by status
          </label>
          <select
            id="status-filter"
            className="nexus-table-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>

          <label htmlFor="plan-filter" className="sr-only">
            Filter by plan
          </label>
          <select
            id="plan-filter"
            className="nexus-table-select"
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setPage(1);
            }}
          >
            {PLAN_OPTIONS.map((plan) => (
              <option key={plan} value={plan}>
                {plan === 'All' ? 'All Plans' : plan}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="nexus-export-btn"
            onClick={handleExportCsv}
            disabled={filtered.length === 0 || isLoading}
          >
            <DownloadIcon />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} width="100%" height="38px" radius="8px" />
          ))}
        </div>
      ) : paginated.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description="No billing records match your current search or filter criteria."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : (
        <>
          <div className="nexus-table-scroll">
            <table className="nexus-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>
                    <button
                      type="button"
                      className="nexus-table__sort-btn"
                      onClick={() => handleSort('customer')}
                    >
                      Customer {sortField === 'customer' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                    </button>
                  </th>
                  <th>Plan</th>
                  <th>
                    <button
                      type="button"
                      className="nexus-table__sort-btn"
                      onClick={() => handleSort('amount')}
                    >
                      Amount {sortField === 'amount' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                    </button>
                  </th>
                  <th>Status</th>
                  <th>Payment Method</th>
                  <th>
                    <button
                      type="button"
                      className="nexus-table__sort-btn"
                      onClick={() => handleSort('date')}
                    >
                      Date {sortField === 'date' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((txn) => (
                  <tr key={txn.id}>
                    <td className="nexus-txn-id tabular-nums">{txn.id}</td>
                    <td>
                      <div className="nexus-customer-cell">
                        <span className="nexus-customer-cell__name">{txn.customer}</span>
                        <span className="nexus-customer-cell__company">{txn.company}</span>
                      </div>
                    </td>
                    <td>
                      <span className="nexus-plan-pill">{txn.plan}</span>
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: 600 }}>
                      ${txn.amount.toLocaleString()}
                    </td>
                    <td>
                      <Badge status={txn.status} />
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{txn.method}</td>
                    <td className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                      {txn.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="nexus-table__footer">
            <span>
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} transactions
            </span>

            <div className="nexus-pagination">
              <button
                type="button"
                className="nexus-page-btn"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="tabular-nums">
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                className="nexus-page-btn"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
