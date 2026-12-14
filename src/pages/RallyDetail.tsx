import { useParams } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useRally, useUserTeam } from '../hooks/useTeam';
import { useManufacturerStandings, useRallyLeaderboard, useRallyResults } from '../hooks/useResults';
import type { LeaderboardEntry, ManufacturerStanding, Result } from '../services/resultsService';
import { formatDateRange, getRallyStatus } from '../utils/rally';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Card from '../components/common/Card';
import LinkButton from '../components/common/LinkButton';
import RallyStatusBadge from '../components/common/RallyStatusBadge';
import Table, { type Column } from '../components/common/Table';

const pos = (n: number) => (n > 0 ? n : '–');

const resultColumns: Column<Result>[] = [
  { header: 'Pos', render: (r) => pos(r.position), className: 'w-12' },
  { header: 'Driver', render: (r) => <span className="text-white">{r.driver?.name ?? `#${r.driver_id}`}</span> },
  { header: 'Team', render: (r) => <span className="text-gray-400">{r.driver?.team}</span> },
  { header: 'Super Sunday', render: (r) => pos(r.super_sunday_pos), className: 'text-center' },
  { header: 'Power Stage', render: (r) => pos(r.power_stage_pos), className: 'text-center' },
  { header: 'Points', render: (r) => <span className="font-bold text-white">{r.points_earned}</span>, className: 'text-right' },
];

const manufacturerColumns: Column<ManufacturerStanding>[] = [
  { header: 'Constructor', render: (m) => <span className="text-white">{m.manufacturer}</span> },
  { header: 'Points', render: (m) => <span className="font-bold text-white">{m.points}</span>, className: 'text-right' },
];

const leaderboardColumns: Column<LeaderboardEntry>[] = [
  { header: '#', render: (e) => e.rank, className: 'w-10' },
  { header: 'Player', render: (e) => <span className="text-white">{e.username}</span> },
  { header: 'Constructor', render: (e) => <span className="text-gray-300">{e.manufacturer}</span> },
  {
    header: 'Drivers',
    render: (e) => <span className="text-gray-400">{e.drivers.map((d) => d.name).join(', ')}</span>,
    className: 'hidden md:table-cell',
  },
  { header: 'Points', render: (e) => <span className="font-bold text-white">{e.points}</span>, className: 'text-right' },
];

const RallyDetail = () => {
  const rallyId = Number(useParams<{ id: string }>().id) || 0;
  const user = useAppSelector((s) => s.auth.user);
  const rally = useRally(rallyId);
  const results = useRallyResults(rallyId);
  const manufacturers = useManufacturerStandings(rallyId);
  const leaderboard = useRallyLeaderboard(rallyId);
  const myTeam = useUserTeam(user ? rallyId : 0);

  if (rally.isLoading) return <Spinner fullPage />;
  if (rally.isError || !rally.data) {
    return (
      <PageContainer title="Rally not found">
        <LinkButton to="/dashboard">Back to the calendar</LinkButton>
      </PageContainer>
    );
  }

  const status = getRallyStatus(rally.data);
  const hasResults = (results.data ?? []).length > 0;

  return (
    <PageContainer
      title={`${rally.data.name}`}
      subtitle={
        <span className="flex flex-wrap items-center gap-2">
          Round {rally.data.round} • {rally.data.country} • {formatDateRange(rally.data.start_date, rally.data.end_date)}
          <RallyStatusBadge status={status} />
        </span>
      }
      actions={
        user && status === 'open' ? (
          <LinkButton to={`/create-team/${rallyId}`}>{myTeam.data ? 'Edit my team' : 'Create my team'}</LinkButton>
        ) : undefined
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Fantasy leaderboard">
            {leaderboard.isError ? (
              <ErrorMessage message={leaderboard.error.message} />
            ) : leaderboard.isLoading ? (
              <Spinner />
            ) : (
              <Table
                columns={leaderboardColumns}
                rows={leaderboard.data ?? []}
                rowKey={(e) => e.team_id}
                isHighlighted={(e) => e.user_id === user?.id}
                emptyMessage="No teams entered yet."
              />
            )}
          </Card>
          <Card title="Rally results">
            {results.isLoading ? (
              <Spinner />
            ) : (
              <Table
                columns={resultColumns}
                rows={results.data ?? []}
                rowKey={(r) => r.id}
                emptyMessage={status === 'open' ? 'Results appear here after the rally.' : 'Results not entered yet.'}
              />
            )}
          </Card>
        </div>
        <Card title="Constructors">
          {hasResults ? (
            <Table columns={manufacturerColumns} rows={manufacturers.data ?? []} rowKey={(m) => m.manufacturer_id} />
          ) : (
            <p className="text-gray-400 text-sm">Constructor points are the best two drivers of each team.</p>
          )}
        </Card>
      </div>
    </PageContainer>
  );
};

export default RallyDetail;
