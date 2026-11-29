import { useAppSelector } from '../store/hooks';
import { useSeasonStandings } from '../hooks/useResults';
import { SEASON } from '../utils/rally';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import { standingColumns } from '../components/standings/standingColumns';

const Standings = () => {
  const user = useAppSelector((s) => s.auth.user);
  const standings = useSeasonStandings(SEASON);

  return (
    <PageContainer title={`${SEASON} standings`} subtitle="Every player's points added up across all rallies">
      <Card>
        {standings.isLoading ? (
          <Spinner />
        ) : standings.isError ? (
          <ErrorMessage message={standings.error.message} onRetry={() => standings.refetch()} />
        ) : (
          <Table
            columns={standingColumns}
            rows={standings.data ?? []}
            rowKey={(s) => s.user_id}
            isHighlighted={(s) => s.user_id === user?.id}
            emptyMessage="No points scored yet. The season starts with Rallye Monte-Carlo."
          />
        )}
      </Card>
    </PageContainer>
  );
};

export default Standings;
