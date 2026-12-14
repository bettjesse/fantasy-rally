import Badge from './Badge';
import type { RallyStatus } from '../../utils/rally';

const config: Record<RallyStatus, { label: string; variant: 'green' | 'yellow' | 'gray' }> = {
  open: { label: 'Open', variant: 'green' },
  locked: { label: 'Locked', variant: 'yellow' },
  finished: { label: 'Finished', variant: 'gray' },
};

const RallyStatusBadge = ({ status }: { status: RallyStatus }) => (
  <Badge variant={config[status].variant}>{config[status].label}</Badge>
);

export default RallyStatusBadge;
