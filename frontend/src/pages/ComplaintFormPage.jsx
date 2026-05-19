/**
 * Complaint Form Page — Register new complaint with AI analysis
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ComplaintForm from '../components/complaints/ComplaintForm';
import AIAnalysisCard from '../components/complaints/AIAnalysisCard';
import { useComplaints } from '../hooks/useComplaints';
import toast from 'react-hot-toast';

export default function ComplaintFormPage() {
  const navigate = useNavigate();
  const { createComplaint } = useComplaints();
  const [loading, setLoading] = useState(false);
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const complaint = await createComplaint(formData);
      setCreatedComplaint(complaint);
      // Navigate to detail page after a brief delay to show AI results
      setTimeout(() => navigate(`/complaints/${complaint._id}`), 2500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Register Complaint</h1>
        <p className="text-muted-foreground mt-1">Submit your complaint and get instant AI analysis</p>
      </motion.div>

      {!createdComplaint ? (
        <ComplaintForm onSubmit={handleSubmit} loading={loading} />
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
            <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
              ✅ Complaint Registered Successfully!
            </p>
            <p className="text-sm text-muted-foreground mt-1">Redirecting to complaint details...</p>
          </div>
          <AIAnalysisCard complaint={createdComplaint} />
        </motion.div>
      )}
    </div>
  );
}
