import type { Rally } from '../../services/teamService';
import { formatDateRange, getRallyStatus } from '../../utils/rally';
import { rallyImageFor, rallyInfoFor } from '../../utils/rallyImage';
import RallyStatusBadge from '../common/RallyStatusBadge';
import LinkButton from '../common/LinkButton';
import Badge from '../common/Badge';

interface RallyCardProps {
  rally: Rally;
  hasTeam: boolean;
  // Large banner used for the next open rally
  featured?: boolean;
}

const RallyCard = ({ rally, hasTeam, featured }: RallyCardProps) => {
  const status = getRallyStatus(rally);
  const info = rallyInfoFor(rally.country);
  const open = status === 'open';

  const actions = (
    <div className="flex flex-wrap gap-2">
      {open && <LinkButton to={`/create-team/${rally.id}`}>{hasTeam ? 'Edit team' : 'Create team'}</LinkButton>}
      <LinkButton to={`/rallies/${rally.id}`} variant={open ? 'secondary' : 'primary'}>
        {open ? 'Details' : 'Leaderboard'}
      </LinkButton>
    </div>
  );

  const badges = (
    <div className="flex flex-wrap items-center gap-2">
      {featured && <Badge variant="accent">Next rally</Badge>}
      <RallyStatusBadge status={status} />
      {hasTeam && <Badge variant="green">Team entered</Badge>}
      {info && <Badge>{info.surface}</Badge>}
    </div>
  );

  if (featured) {
    return (
      <article className="relative overflow-hidden rounded-xl border border-[#FF3A2F]/60 min-h-80 md:min-h-96 flex">
        <img
          src={rallyImageFor(rally.country)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0A0E17] via-[#0A0E17]/70 to-transparent" />
        <div className="relative mt-auto md:my-auto p-6 md:p-10 max-w-xl space-y-4">
          {badges}
          <div>
            <div className="text-[#FF3A2F] text-sm font-bold uppercase tracking-widest">Round {rally.round}</div>
            <h3 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">{rally.name}</h3>
            <div className="text-gray-300 mt-1">
              {rally.country} • {formatDateRange(rally.start_date, rally.end_date)}
            </div>
          </div>
          {info && <p className="text-gray-200">{info.blurb}</p>}
          {actions}
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border bg-[#1A1A1A] transition-colors ${
        open ? 'border-gray-800 hover:border-gray-600' : 'border-gray-800 opacity-80 hover:opacity-100'
      }`}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={rallyImageFor(rally.country)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
        <div className="absolute top-3 left-3 bg-[#0A0E17]/80 backdrop-blur rounded-md px-2 py-1 text-white text-sm font-bold">
          R{rally.round}
        </div>
      </div>
      <div className="flex flex-col flex-1 p-4 pt-1 gap-3">
        <div>
          <h3 className="text-white text-lg font-bold">{rally.name}</h3>
          <div className="text-gray-400 text-sm">
            {rally.country} • {formatDateRange(rally.start_date, rally.end_date)}
          </div>
        </div>
        {badges}
        {info && <p className="text-gray-400 text-sm">{info.blurb}</p>}
        <div className="mt-auto pt-1">{actions}</div>
      </div>
    </article>
  );
};

export default RallyCard;
