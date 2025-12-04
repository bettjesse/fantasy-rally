import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useRallies } from '../hooks/useTeam';

const Dashboard: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const { data: rallies, isLoading } = useRallies();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0E17] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // Get upcoming rallies (ones that haven't started yet), sorted by start date
  const upcomingRallies = rallies
    ?.filter(rally => new Date(rally.start_date) > new Date())
    .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
  
  // Get the next rally
  const nextRally = upcomingRallies?.[0];

  return (
    <div className="min-h-screen bg-[#0A0E17] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {user?.username}! 🏁
            </h1>
            <p className="text-gray-400">
              Build your dream WRC team and compete for glory
            </p>
          </div>
          <Link
            to="/my-teams"
            className="bg-[#1A1A1A] border border-gray-800 hover:border-[#FF3A2F] text-white px-6 py-3 rounded-md font-semibold transition-all"
          >
            View My Teams
          </Link>
        </div>

        {/* Active Rally Section */}
        {nextRally && (
          <div className="bg-[#1A1A1A] rounded-lg p-8 mb-8 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-block bg-[#FF3A2F] text-white text-xs px-3 py-1 rounded-full mb-3 font-semibold">
                  NEXT RALLY
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {nextRally.name}
                </h2>
                <p className="text-gray-400 mb-1">📍 {nextRally.location}</p>
                <p className="text-gray-400">
                  🗓️ {new Date(nextRally.start_date).toLocaleDateString()} - {new Date(nextRally.end_date).toLocaleDateString()}
                </p>
              </div>
              <Link
                to={`/create-team/${nextRally.id}`}
                className="bg-[#FF3A2F] text-white px-8 py-3 rounded-md font-medium hover:bg-[#E02A20] transition-colors"
              >
                Create Team
              </Link>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
            <div className="text-gray-400 mb-2">Total Points</div>
            <div className="text-3xl font-bold text-white">0</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
            <div className="text-gray-400 mb-2">Global Rank</div>
            <div className="text-3xl font-bold text-white">-</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
            <div className="text-gray-400 mb-2">Teams Created</div>
            <div className="text-3xl font-bold text-white">0</div>
          </div>
        </div>

        {/* All Rallies */}
        <div className="bg-[#1A1A1A] rounded-lg p-8 border border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-6">
            {upcomingRallies && upcomingRallies.length > 0 ? 'Upcoming Rallies' : 'All Rallies'}
          </h3>
          
          {!upcomingRallies || upcomingRallies.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              No upcoming rallies at the moment
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingRallies.map((rally) => (
                <div
                  key={rally.id}
                  className="flex items-center justify-between p-4 bg-[#0A0E17] rounded-md border border-gray-700 hover:border-[#FF3A2F] transition-colors"
                >
                  <div>
                    <div className="text-white font-medium">{rally.name}</div>
                    <div className="text-gray-400 text-sm">
                      📍 {rally.location} • 🗓️ {new Date(rally.start_date).toLocaleDateString()}
                    </div>
                  </div>
                  <Link
                    to={`/create-team/${rally.id}`}
                    className="bg-[#FF3A2F] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#E02A20] transition-colors"
                  >
                    Create Team
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
