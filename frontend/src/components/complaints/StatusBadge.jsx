/** Status Badge — colored chip for complaint status */
import { Badge } from '../ui/Badge';
import { STATUS_COLORS } from '../../utils/constants';

export default function StatusBadge({ status }) {
  return (
    <Badge className={`${STATUS_COLORS[status] || ''} border`}>
      {status}
    </Badge>
  );
}
