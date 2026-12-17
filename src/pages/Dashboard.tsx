import { useAppSelector } from '../store/hooks';
import { useRallies, useUserTeams } from '../hooks/useTeam';
import { useSeasonStandings } from '../hooks/useResults';
import { SEASON, getRallyStatus, sortByStart } from '../utils/rally';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import LinkButton from '../components/common/LinkButton';
import RallyCard from '../components/rally/RallyCard';

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
    <div className="text-gray-400 mb-2">{label}</div>
    <div className="text-3xl font-bold text-white">{value}</div>
  </div>
);

const Dashboard = () => {
  const user = useAppSelector((state) => state.auth.user);
  const rallies = useRallies();
  const teams = useUserTeams();
  const standings = useSeasonStandings(SEASON);

  if (rallies.isLoading) return <Spinner fullPage message="Loading the season calendar..." />;

  const calendar = sortByStart(rallies.data ?? []);
  const nextRally = calendar.find((r) => getRallyStatus(r) === 'open');
  const teamRallyIds = new Set((teams.data ?? []).map((t) => t.rally_id));
  const totalPoints = (teams.data ?? []).reduce((sum, t) => sum + (t.points ?? 0), 0);
  const myStanding = standings.data?.find((s) => s.user_id === user?.id);

  return (
    <PageContainer
      title={`Welcome back, ${user?.username ?? ''}! 🏁`}
      subtitle={`Pick your team for each round of the ${SEASON} season`}
      actions={<LinkButton to="/my-teams" variant="secondary">View my teams</LinkButton>}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Season points" value={totalPoints} />
        <StatCard label="Season rank" value={myStanding ? `#${myStanding.rank}` : '-'} />
        <StatCard label="Teams entered" value={teams.data?.length ?? 0} />
      </div>

      {rallies.isError && <ErrorMessage message={rallies.error.message} onRetry={() => rallies.refetch()} />}
      {teams.isError && <ErrorMessage message={`Could not load your teams: ${teams.error.message}`} />}
      {!rallies.isError && calendar.length === 0 && (
        <p className="text-center text-gray-400 py-8">The calendar hasn't been published yet.</p>
      )}

      {nextRally && (
        <section className="mb-10">
          <RallyCard rally={nextRally} hasTeam={teamRallyIds.has(nextRally.id)} featured />
        </section>
      )}

      {calendar.length > 0 && (
        <section>
          <h2 className="text-white text-2xl font-bold mb-4">{SEASON} calendar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {calendar
              .filter((r) => r.id !== nextRally?.id)
              .map((rally) => (
                <RallyCard key={rally.id} rally={rally} hasTeam={teamRallyIds.has(rally.id)} />
              ))}
          </div>
        </section>
      )}
    </PageContainer>
  );
};

export default Dashboard;
