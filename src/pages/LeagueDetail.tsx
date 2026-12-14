import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useDeleteLeague, useLeague, useLeaveLeague } from '../hooks/useLeagues';
import { useRallies } from '../hooks/useTeam';
import { getRallyStatus, sortByStart } from '../utils/rally';
import { inputClass, secondaryButtonClass } from '../utils/styles';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Card from '../components/common/Card';
import LinkButton from '../components/common/LinkButton';
import Table from '../components/common/Table';
import { standingColumns } from '../components/standings/standingColumns';

const LeagueDetail = () => {
  const leagueId = Number(useParams<{ id: string }>().id) || 0;
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  const [rallyId, setRallyId] = useState(0);
  const [copied, setCopied] = useState(false);

  const detail = useLeague(leagueId, rallyId || undefined);
  const rallies = useRallies();
  const leave = useLeaveLeague();
  const remove = useDeleteLeague();

  if (detail.isLoading && !detail.data) return <Spinner fullPage />;
  if (detail.isError && !detail.data) {
    return (
      <PageContainer title="League unavailable">
        <div className="space-y-4">
          <ErrorMessage message={detail.error.message} />
          <LinkButton to="/leagues">Back to leagues</LinkButton>
        </div>
      </PageContainer>
    );
  }
  if (!detail.data) return null;

  const { league, standings } = detail.data;
  const isOwner = league.owner_id === user?.id;
  const started = sortByStart(rallies.data ?? []).filter((r) => getRallyStatus(r) !== 'open');

  const copyCode = async () => {
    await navigator.clipboard.writeText(league.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onLeave = () => leave.mutate(league.id, { onSuccess: () => navigate('/leagues') });
  const onDelete = () => {
    if (window.confirm(`Delete "${league.name}" for everyone? This can't be undone.`)) {
      remove.mutate(league.id, { onSuccess: () => navigate('/leagues') });
    }
  };
  const actionError = leave.error ?? remove.error;

  return (
    <PageContainer
      title={league.name}
      subtitle={`${league.members} member${league.members === 1 ? '' : 's'} • ${league.season} season`}
      actions={
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">Invite code</span>
          <code className="bg-[#1A1A1A] border border-gray-700 rounded px-3 py-2 text-white tracking-widest">{league.code}</code>
          <button type="button" onClick={copyCode} className={secondaryButtonClass}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      }
    >
      <Card
        title={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>Standings</span>
            <select
              className={`${inputClass} text-sm font-normal`}
              value={rallyId}
              onChange={(e) => setRallyId(Number(e.target.value))}
              aria-label="Standings for"
            >
              <option value={0}>Whole season</option>
              {started.map((r) => (
                <option key={r.id} value={r.id}>
                  R{r.round} {r.name}
                </option>
              ))}
            </select>
          </div>
        }
      >
        <Table
          columns={standingColumns}
          rows={standings}
          rowKey={(s) => s.user_id}
          isHighlighted={(s) => s.user_id === user?.id}
          emptyMessage="No points yet. Standings fill in once rallies have been scored."
        />
      </Card>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {actionError && <ErrorMessage message={actionError.message} />}
        {isOwner ? (
          <button type="button" onClick={onDelete} disabled={remove.isPending} className="text-red-400 hover:text-red-300 text-sm">
            Delete league
          </button>
        ) : (
          <button type="button" onClick={onLeave} disabled={leave.isPending} className="text-red-400 hover:text-red-300 text-sm">
            Leave league
          </button>
        )}
      </div>
    </PageContainer>
  );
};

export default LeagueDetail;
