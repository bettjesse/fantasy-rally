import { useLocation } from 'react-router-dom';
import { useRallies, useUserTeams } from '../hooks/useTeam';
import { formatDateRange, isRallyOpen } from '../utils/rally';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import LinkButton from '../components/common/LinkButton';
import RallyStatusBadge from '../components/common/RallyStatusBadge';
import { getRallyStatus } from '../utils/rally';
import { liveryFor } from '../utils/livery';
import { rallyImageFor } from '../utils/rallyImage';
import RallyCar from '../components/team/RallyCar';

const MyTeams = () => {
  const teams = useUserTeams();
  const rallies = useRallies();
  const saved = (useLocation().state as { saved?: string } | null)?.saved;

  if (teams.isLoading || rallies.isLoading) return <Spinner fullPage message="Loading your teams..." />;

  const rallyById = new Map((rallies.data ?? []).map((r) => [r.id, r]));
  const list = [...(teams.data ?? [])].sort(
    (a, b) => (rallyById.get(a.rally_id)?.round ?? 0) - (rallyById.get(b.rally_id)?.round ?? 0),
  );

  return (
    <PageContainer
      title="My teams 🏆"
      subtitle={`${list.length} team${list.length === 1 ? '' : 's'} • ${list.reduce((s, t) => s + t.points, 0)} points this season`}
      actions={<LinkButton to="/dashboard">Pick a new team</LinkButton>}
    >
      {saved && (
        <div className="mb-6">
          <ErrorMessage variant="success" message={`Your team for ${saved} is saved.`} />
        </div>
      )}
      {teams.isError && <ErrorMessage message={teams.error.message} onRetry={() => teams.refetch()} />}
      {!teams.isError && list.length === 0 && (
        <div className="bg-[#1A1A1A] rounded-lg p-12 text-center border border-gray-800">
          <p className="text-gray-400 text-lg mb-4">You haven't entered a team yet.</p>
          <LinkButton to="/dashboard">See the calendar</LinkButton>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((team) => {
          const rally = rallyById.get(team.rally_id);
          const constructor = team.manufacturer?.name;
          return (
            <div key={team.id} className="bg-[#1A1A1A] rounded-lg border border-gray-800 flex flex-col overflow-hidden">
              <div className="relative h-28">
                <img src={rallyImageFor(rally?.country)} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/50 to-transparent" />
                <div className="relative h-full p-4 flex items-end justify-between gap-2">
                  <h2 className="text-lg font-bold text-white drop-shadow">{rally ? `R${rally.round} ${rally.name}` : `Rally ${team.rally_id}`}</h2>
                  {rally && <RallyStatusBadge status={getRallyStatus(rally)} />}
                </div>
              </div>

              <div className="p-6 pt-2 flex flex-col flex-1">
              {rally && <p className="text-gray-400 text-sm mb-4">{formatDateRange(rally.start_date, rally.end_date)}</p>}

              <div className="text-3xl font-bold text-[#FF3A2F] mb-4">{team.points} pts</div>

              <div className="flex items-center gap-3 mb-4 rounded-lg bg-gradient-to-r from-slate-600/30 to-transparent p-2">
                <RallyCar livery={liveryFor(constructor)} team={constructor} className="w-24 shrink-0" />
                <div className="text-sm min-w-0">
                  <div className="text-gray-400 text-xs uppercase tracking-wide">Constructor</div>
                  <div className="text-white font-semibold truncate">{constructor}</div>
                </div>
              </div>
              <ul className="text-sm text-white space-y-2 mb-6">
                {team.team_drivers.map((td) => (
                  <li key={td.driver_id} className="flex items-center gap-3">
                    <RallyCar livery={liveryFor(td.driver.team)} team={td.driver.team} className="w-12 shrink-0" />
                    <span className="flex-1 min-w-0 flex items-center gap-2">
                      <span className="truncate">{td.driver.name}</span>
                      {td.driver_id === team.captain_id && (
                        <span
                          className="shrink-0 rounded-full bg-yellow-400 text-[#0A0E17] text-[10px] font-bold px-1.5 py-0.5"
                          title="Captain: scores double"
                        >
                          C
                        </span>
                      )}
                    </span>
                    <span className="text-gray-500 text-xs truncate">{td.driver.team}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-2">
                {rally && isRallyOpen(rally) && <LinkButton to={`/create-team/${team.rally_id}`}>Edit team</LinkButton>}
                <LinkButton to={`/rallies/${team.rally_id}`} variant="secondary">Leaderboard</LinkButton>
              </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageContainer>
  );
};

export default MyTeams;
