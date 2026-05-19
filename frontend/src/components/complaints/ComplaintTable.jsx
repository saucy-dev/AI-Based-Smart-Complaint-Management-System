/**
 * Complaint Table — Displays complaints in a responsive table/card layout
 * Supports status update, delete, and navigation to detail
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Trash2, MapPin, Calendar, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import { COMPLAINT_STATUSES, CATEGORY_ICONS } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';

export default function ComplaintTable({ complaints, onUpdate, onDelete }) {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      await onUpdate(id, { status });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {complaints.map((complaint, i) => (
          <motion.div
            key={complaint._id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ delay: i * 0.03 }}
            className="rounded-xl border bg-card hover:shadow-md transition-shadow"
          >
            <div className="p-4 md:p-5">
              {/* Header Row */}
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{CATEGORY_ICONS[complaint.category] || '📋'}</span>
                    <h3 className="font-semibold truncate">{complaint.title}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {complaint.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {new Date(complaint.createdAt).toLocaleDateString()}
                    </span>
                    <span>{complaint.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={complaint.status} />
                  <PriorityBadge priority={complaint.priority} />
                </div>
              </div>

              {/* Description Preview */}
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {complaint.description}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
                {complaint.department && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                    🏢 {complaint.department}
                  </span>
                )}
                <div className="flex-1" />

                {/* Status Update (Admin) */}
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <Select
                      value={complaint.status}
                      onChange={(e) => handleStatusChange(complaint._id, e.target.value)}
                      className="h-8 text-xs w-32"
                      disabled={updatingId === complaint._id}
                    >
                      {COMPLAINT_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Select>
                    {updatingId === complaint._id && <Loader2 className="h-3 w-3 animate-spin" />}
                  </div>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/complaints/${complaint._id}`)}
                  id={`view-${complaint._id}`}
                >
                  <Eye className="h-4 w-4 mr-1" /> View
                </Button>

                {isAdmin && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(complaint._id)}
                    disabled={deletingId === complaint._id}
                    id={`delete-${complaint._id}`}
                  >
                    {deletingId === complaint._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
