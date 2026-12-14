import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCreateLeague, useJoinLeague, useMyLeagues } from '../hooks/useLeagues';
import { inputClass, primaryButtonClass } from '../utils/styles';
import PageContainer from '../components/common/PageContainer';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Card from '../components/common/Card';

const Leagues = () => {
  const navigate = useNavigate();
  const leagues = useMyLeagues();
  const createLeague = useCreateLeague();
  const joinLeague = useJoinLeague();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    createLeague.mutate(name.trim(), { onSuccess: (league) => navigate(`/leagues/${league.id}`) });
  };

  const onJoin = (e: FormEvent) => {
    e.preventDefault();
    joinLeague.mutate(code.trim(), { onSuccess: (league) => navigate(`/leagues/${league.id}`) });
  };

  return (
    <PageContainer title="Leagues" subtitle="Compete privately with friends, family or colleagues">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="My leagues" className="lg:col-span-2">
          {leagues.isLoading && <Spinner />}
          {leagues.isError && <ErrorMessage message={leagues.error.message} onRetry={() => leagues.refetch()} />}
          {leagues.data?.length === 0 && (
            <p className="text-gray-400">You're not in any league yet. Create one and share the code, or join with a code.</p>
          )}
          <div className="space-y-3">
            {leagues.data?.map((league) => (
              <Link
                key={league.id}
                to={`/leagues/${league.id}`}
                className="flex items-center justify-between p-4 rounded-md bg-[#0A0E17] border border-gray-700 hover:border-[#FF3A2F] transition-colors"
              >
                <div>
                  <div className="text-white font-medium">{league.name}</div>
                  <div className="text-gray-400 text-sm">
                    {league.members} member{league.members === 1 ? '' : 's'} • {league.season} season
                  </div>
                </div>
                <span className="text-gray-500">→</span>
              </Link>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Create a league">
            <form onSubmit={onCreate} className="space-y-3">
              <input
                className={`${inputClass} w-full`}
                placeholder="League name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={3}
                maxLength={50}
                required
              />
              {createLeague.isError && <ErrorMessage message={createLeague.error.message} />}
              <button type="submit" className={`${primaryButtonClass} w-full`} disabled={createLeague.isPending}>
                {createLeague.isPending ? 'Creating...' : 'Create league'}
              </button>
            </form>
          </Card>

          <Card title="Join with a code">
            <form onSubmit={onJoin} className="space-y-3">
              <input
                className={`${inputClass} w-full uppercase tracking-widest`}
                placeholder="e.g. K7P2XQ9M"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
              {joinLeague.isError && <ErrorMessage message={joinLeague.error.message} />}
              <button type="submit" className={`${primaryButtonClass} w-full`} disabled={joinLeague.isPending}>
                {joinLeague.isPending ? 'Joining...' : 'Join league'}
              </button>
            </form>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default Leagues;
