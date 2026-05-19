/**
 * Dashboard Stats Cards — KPI cards for the admin dashboard
 */
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

export default function StatsCards({ stats }) {
  if (!stats) return null;

  const getCount = (arr, key) => arr?.find((s) => s._id === key)?.count || 0;

  const cards = [
    {
      title: 'Total Complaints',
      value: stats.total || 0,
      icon: FileText,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Pending',
      value: getCount(stats.byStatus, 'Pending'),
      icon: Clock,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
    },
    {
      title: 'In Progress',
      value: getCount(stats.byStatus, 'In Progress'),
      icon: AlertTriangle,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
    {
      title: 'Resolved',
      value: getCount(stats.byStatus, 'Resolved'),
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{card.title}</p>
                  <p className="text-3xl font-bold mt-1">{card.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <card.icon className={`h-6 w-6 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
