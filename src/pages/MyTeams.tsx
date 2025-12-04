import React from 'react';
import { Link } from 'react-router-dom';
import { useRallies, useUserTeam } from '../hooks/useTeam';
import type { Rally } from '../services/teamService';

const MyTeams: React.FC = () => {
  const { data: rallies, isLoading: ralliesLoading } = useRallies();

  if (ralliesLoading) {
    return (
      <div className="min-h-screen bg-[#0A0E17] flex items-center justify-center">
        <div className="text-white text-xl">Loading your teams...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E17] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">My Teams 🏆</h1>
          <p className="text-gray-400">
            View and manage your fantasy rally teams
          </p>
        </div>

        {/* Teams Grid */}
        {!rallies || rallies.length === 0 ? (
          <div className="bg-[#1A1A1A] rounded-lg p-12 text-center">
            <p className="text-gray-400 text-lg mb-4">No rallies available yet.</p>
            <Link
              to="/dashboard"
              className="inline-block bg-[#FF3A2F] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#E6342A] transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rallies.map((rally) => (
              <TeamCard key={rally.id} rally={rally} />
            ))}
          </div>
        )}

        {/* Back to Dashboard */}
        <div className="mt-8 text-center">
          <Link
            to="/dashboard"
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

// Component to fetch and display team for a specific rally
const TeamCard: React.FC<{ rally: Rally }> = ({ rally }) => {
  const { data, isLoading, isError } = useUserTeam(rally.id);

  // If no team created for this rally, don't show the card
  if (isError || !data?.team) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 animate-pulse">
        <div className="h-20 bg-gray-800 rounded mb-4"></div>
        <div className="h-40 bg-gray-800 rounded"></div>
      </div>
    );
  }

  const team = data.team;

  return (
    <div className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-gray-800 hover:border-[#FF3A2F] transition-all">
      {/* Team Header */}
      <div className="bg-gradient-to-r from-[#FF3A2F] to-[#E6342A] p-4">
        <h3 className="text-white font-bold text-xl">{rally.name}</h3>
        <p className="text-white/80 text-sm">{rally.location}</p>
      </div>

      {/* Team Details */}
      <div className="p-6">
        {/* Manufacturer */}
        <div className="mb-4">
          <p className="text-gray-400 text-sm mb-1">Manufacturer</p>
          <p className="text-white font-semibold text-lg">
            {team.manufacturer?.name || 'N/A'}
          </p>
          <p className="text-gray-500 text-sm">
            ${team.manufacturer?.price || 0}
          </p>
        </div>

        {/* Drivers */}
        <div className="mb-4">
          <p className="text-gray-400 text-sm mb-2">Drivers ({team.team_drivers?.length || 0})</p>
          <div className="space-y-2">
            {team.team_drivers?.map((td) => (
              <div
                key={td.driver_id}
                className="flex items-center justify-between bg-[#0A0E17] p-2 rounded"
              >
                <span className="text-white text-sm">{td.driver?.name}</span>
                <span className="text-gray-400 text-xs">${td.driver?.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Points */}
        <div className="pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Total Points</span>
            <span className="text-[#FF3A2F] font-bold text-xl">{team.points || 0}</span>
          </div>
        </div>

        {/* Budget Info */}
        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Total Budget Used</span>
            <span className="text-white font-semibold">
              ${
                (team.manufacturer?.price || 0) +
                (team.team_drivers?.reduce((sum, td) => sum + (td.driver?.price || 0), 0) || 0)
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTeams;
