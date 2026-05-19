/** AI Analysis Card — Displays AI analysis results for a complaint */
import { motion } from 'framer-motion';
import { Brain, Zap, Building2, FileText, MessageSquare } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import PriorityBadge from './PriorityBadge';

export default function AIAnalysisCard({ complaint }) {
  if (!complaint?.aiSummary && !complaint?.department) return null;

  const items = [
    { icon: Zap, label: 'Urgency Score', value: `${complaint.urgencyScore}/10`, color: 'text-amber-500' },
    { icon: Building2, label: 'Department', value: complaint.department, color: 'text-blue-500' },
    { icon: FileText, label: 'AI Summary', value: complaint.aiSummary, color: 'text-emerald-500' },
    { icon: MessageSquare, label: 'Auto Response', value: complaint.autoResponse, color: 'text-purple-500' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Analysis
            <PriorityBadge priority={complaint.priority} />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item, i) =>
            item.value ? (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex gap-3"
              >
                <item.icon className={`h-5 w-5 mt-0.5 shrink-0 ${item.color}`} />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{item.label}</p>
                  <p className="text-sm mt-0.5">{item.value}</p>
                </div>
              </motion.div>
            ) : null
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
