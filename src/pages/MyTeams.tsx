import { useLocation } from 'react-router-dom';
import { useRallies, useUserTeams } from '../hooks/useTeam';
import { formatDateRange, isRallyOpen } from '../utils/rally';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import LinkButton from '../components/common/LinkButton';
import RallyStatusBadge from '../components/common/RallyStatusBadge';
import { getRallyStatus } from '../utils/rally';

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
          return (
            <div key={team.id} className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="text-lg font-bold text-white">{rally ? `R${rally.round} ${rally.name}` : `Rally ${team.rally_id}`}</h2>
                {rally && <RallyStatusBadge status={getRallyStatus(rally)} />}
              </div>
              {rally && <p className="text-gray-400 text-sm mb-4">{formatDateRange(rally.start_date, rally.end_date)}</p>}

              <div className="text-3xl font-bold text-[#FF3A2F] mb-4">{team.points} pts</div>

              <div className="text-sm mb-2">
                <span className="text-gray-400">Constructor: </span>
                <span className="text-white">{team.manufacturer?.name}</span>
              </div>
              <ul className="text-sm text-white space-y-1 mb-6">
                {team.team_drivers.map((td) => (
                  <li key={td.driver_id} className="flex justify-between">
                    <span>{td.driver.name}</span>
                    <span className="text-gray-500">{td.driver.team}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-2">
                {rally && isRallyOpen(rally) && <LinkButton to={`/create-team/${team.rally_id}`}>Edit team</LinkButton>}
                <LinkButton to={`/rallies/${team.rally_id}`} variant="secondary">Leaderboard</LinkButton>
              </div>
            </div>
          );
        })}
      </div>
    </PageContainer>
  );
};

export default MyTeams;
