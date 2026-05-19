/**
 * Complaint Context — Global complaint state management
 * Handles CRUD operations and data fetching
 */
import { createContext, useState, useCallback } from 'react';
import complaintService from '../services/complaintService';
import toast from 'react-hot-toast';

export const ComplaintContext = createContext(null);

export function ComplaintProvider({ children }) {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await complaintService.getAll(params);
      setComplaints(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await complaintService.getStats();
      setStats(res.data.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  const createComplaint = useCallback(async (data) => {
    const res = await complaintService.create(data);
    toast.success('Complaint registered successfully!');
    return res.data.data;
  }, []);

  const updateComplaint = useCallback(async (id, data) => {
    const res = await complaintService.update(id, data);
    setComplaints((prev) =>
      prev.map((c) => (c._id === id ? res.data.data : c))
    );
    toast.success('Complaint updated successfully!');
    return res.data.data;
  }, []);

  const deleteComplaint = useCallback(async (id) => {
    await complaintService.delete(id);
    setComplaints((prev) => prev.filter((c) => c._id !== id));
    toast.success('Complaint deleted successfully!');
  }, []);

  const searchComplaints = useCallback(async (location) => {
    setLoading(true);
    try {
      const res = await complaintService.search(location);
      setComplaints(res.data.data);
      setPagination(null);
    } catch (err) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  }, []);

  const filterComplaints = useCallback(async (params) => {
    setLoading(true);
    try {
      const res = await complaintService.filter(params);
      setComplaints(res.data.data);
      setPagination(null);
    } catch (err) {
      toast.error('Filter failed');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <ComplaintContext.Provider
      value={{
        complaints, stats, pagination, loading,
        fetchComplaints, fetchStats, createComplaint,
        updateComplaint, deleteComplaint,
        searchComplaints, filterComplaints,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}
