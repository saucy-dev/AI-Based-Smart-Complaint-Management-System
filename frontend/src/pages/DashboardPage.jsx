/**
 * Dashboard Page — Admin analytics overview
 * Shows stats cards, charts, and recent complaints
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import StatsCards from '../components/dashboard/StatsCards';
import Charts from '../components/dashboard/Charts';
import ComplaintTable from '../components/complaints/ComplaintTable';
import { StatsSkeleton } from '../components/common/SkeletonLoader';
import { useComplaints } from '../hooks/useComplaints';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { user } = useAuth();
  const { complaints, stats, loading, fetchComplaints, fetchStats, updateComplaint, deleteComplaint } = useComplaints();

  useEffect(() => {
    fetchComplaints({ limit: 5, sortBy: '-createdAt' });
    fetchStats();
  }, [fetchComplaints, fetchStats]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome back, <span className="gradient-text">{user?.name}</span>
          </h1>
          <p className="text-muted-foreground mt-1">Here&apos;s an overview of complaint activity</p>
        </div>
        <Link to="/complaints/new">
          <Button id="new-complaint-dashboard-btn">
            <PlusCircle className="mr-2 h-4 w-4" /> New Complaint
          </Button>
        </Link>
      </motion.div>

      {/* Stats Cards */}
      {stats ? <StatsCards stats={stats} /> : <StatsSkeleton />}

      {/* Charts */}
      <Charts stats={stats} />

      {/* Recent Complaints */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Complaints</h2>
          <Link to="/complaints">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : (
          <ComplaintTable
            complaints={complaints.slice(0, 5)}
            onUpdate={updateComplaint}
            onDelete={deleteComplaint}
          />
        )}
      </motion.div>
    </div>
  );
}
