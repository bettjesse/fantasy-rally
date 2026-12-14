import type { Rally } from '../../services/teamService';
import { formatDateRange, getRallyStatus } from '../../utils/rally';
import RallyStatusBadge from '../common/RallyStatusBadge';
import LinkButton from '../common/LinkButton';
import Badge from '../common/Badge';

interface RallyCalendarRowProps {
  rally: Rally;
  hasTeam: boolean;
  isNext: boolean;
}

const RallyCalendarRow = ({ rally, hasTeam, isNext }: RallyCalendarRowProps) => {
  const status = getRallyStatus(rally);
  return (
    <div
      className={`flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-md border transition-colors ${
        isNext ? 'bg-[#FF3A2F]/10 border-[#FF3A2F]' : 'bg-[#0A0E17] border-gray-700 hover:border-gray-500'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="text-2xl font-bold text-gray-500 w-10 text-center">{rally.round}</div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-white font-medium">{rally.name}</span>
            <RallyStatusBadge status={status} />
            {isNext && <Badge variant="accent">Next rally</Badge>}
            {hasTeam && <Badge variant="green">Team entered</Badge>}
          </div>
          <div className="text-gray-400 text-sm">
            {rally.country} • {formatDateRange(rally.start_date, rally.end_date)}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {status === 'open' ? (
          <LinkButton to={`/create-team/${rally.id}`}>{hasTeam ? 'Edit team' : 'Create team'}</LinkButton>
        ) : null}
        <LinkButton to={`/rallies/${rally.id}`} variant={status === 'open' ? 'secondary' : 'primary'}>
          {status === 'open' ? 'Details' : 'View leaderboard'}
        </LinkButton>
      </div>
    </div>
  );
};

export default RallyCalendarRow;
