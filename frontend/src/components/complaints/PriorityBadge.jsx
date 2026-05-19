/** Priority Badge — colored chip for complaint priority */
import { Badge } from '../ui/Badge';
import { PRIORITY_COLORS } from '../../utils/constants';

export default function PriorityBadge({ priority }) {
  return (
    <Badge className={`${PRIORITY_COLORS[priority] || ''} border`}>
      {priority}
    </Badge>
  );
}
