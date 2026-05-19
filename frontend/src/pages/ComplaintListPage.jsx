/**
 * Complaint List Page — View, search, filter, and manage all complaints
 */
import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, PlusCircle, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import ComplaintTable from '../components/complaints/ComplaintTable';
import EmptyState from '../components/common/EmptyState';
import { TableSkeleton } from '../components/common/SkeletonLoader';
import { useComplaints } from '../hooks/useComplaints';
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES, COMPLAINT_PRIORITIES } from '../utils/constants';

export default function ComplaintListPage() {
  const { complaints, pagination, loading, fetchComplaints, searchComplaints, filterComplaints, updateComplaint, deleteComplaint } = useComplaints();
  const [searchLocation, setSearchLocation] = useState('');
  const [filters, setFilters] = useState({ category: '', priority: '', status: '' });
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => { fetchComplaints({ limit: 20 }); }, [fetchComplaints]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchLocation.trim()) { searchComplaints(searchLocation.trim()); setIsFiltering(true); }
  };

  const handleFilter = () => {
    const active = {};
    if (filters.category) active.category = filters.category;
    if (filters.priority) active.priority = filters.priority;
    if (filters.status) active.status = filters.status;
    if (Object.keys(active).length) { filterComplaints(active); setIsFiltering(true); }
  };

  const handleReset = () => {
    setSearchLocation(''); setFilters({ category: '', priority: '', status: '' }); setIsFiltering(false);
    fetchComplaints({ limit: 20 });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">All Complaints</h1>
          <p className="text-muted-foreground mt-1">{pagination ? `${pagination.total} total` : 'Manage complaints'}</p>
        </div>
        <Link to="/complaints/new"><Button id="new-complaint-list-btn"><PlusCircle className="mr-2 h-4 w-4" /> New Complaint</Button></Link>
      </motion.div>

      {/* Search & Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl border bg-card p-4 space-y-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by location..." value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} className="pl-9" id="search-location" />
          </div>
          <Button type="submit" variant="secondary" id="search-btn"><Search className="h-4 w-4" /></Button>
        </form>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[140px]">
            <Select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} id="filter-category">
              <option value="">All Categories</option>
              {COMPLAINT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
          <div className="flex-1 min-w-[120px]">
            <Select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })} id="filter-priority">
              <option value="">All Priorities</option>
              {COMPLAINT_PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
          </div>
          <div className="flex-1 min-w-[120px]">
            <Select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} id="filter-status">
              <option value="">All Statuses</option>
              {COMPLAINT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </div>
          <Button onClick={handleFilter} variant="secondary" id="apply-filters-btn"><Filter className="mr-1 h-4 w-4" /> Apply</Button>
          {isFiltering && <Button onClick={handleReset} variant="ghost" size="sm" id="reset-filters-btn"><X className="mr-1 h-3 w-3" /> Reset</Button>}
        </div>
      </motion.div>

      {/* List */}
      {loading ? <TableSkeleton rows={5} /> : complaints.length > 0 ? (
        <>
          <ComplaintTable complaints={complaints} onUpdate={updateComplaint} onDelete={deleteComplaint} />
          {pagination && pagination.pages > 1 && (
            <div className="flex justify-center gap-2 pt-4">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                <Button key={p} variant={p === pagination.page ? 'default' : 'outline'} size="sm" onClick={() => fetchComplaints({ page: p, limit: 20 })}>{p}</Button>
              ))}
            </div>
          )}
        </>
      ) : <EmptyState title="No complaints found" description={isFiltering ? 'Try adjusting filters.' : 'No complaints registered yet.'} />}
    </div>
  );
}
