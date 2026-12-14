import { apiRequest } from './api';
import type { Driver } from './teamService';

export interface Result {
  id: number;
  rally_id: number;
  driver_id: number;
  driver?: Driver;
  position: number;
  super_sunday_pos: number;
  power_stage_pos: number;
  stage_wins: number;
  not_nominated: boolean;
  points_earned: number;
}

export interface LeaderboardEntry {
  rank: number;
  team_id: number;
  user_id: number;
  username: string;
  points: number;
  manufacturer: string;
  drivers: { id: number; name: string; team: string }[];
}

export interface ManufacturerStanding {
  manufacturer_id: number;
  manufacturer: string;
  points: number;
}

export interface StandingEntry {
  rank: number;
  user_id: number;
  username: string;
  points: number;
  rallies: number;
}

export const getRallyResults = async (rallyId: number): Promise<Result[]> => {
  const { results } = await apiRequest<{ results: Result[] }>(`/api/results/rally/${rallyId}`);
  return results ?? [];
};

export const getRallyLeaderboard = async (rallyId: number): Promise<LeaderboardEntry[]> => {
  const { leaderboard } = await apiRequest<{ leaderboard: LeaderboardEntry[] }>(`/api/leaderboard/rally/${rallyId}`);
  return leaderboard ?? [];
};

export const getManufacturerStandings = async (rallyId: number): Promise<ManufacturerStanding[]> => {
  const { manufacturer_standings } = await apiRequest<{ manufacturer_standings: ManufacturerStanding[] }>(
    `/api/manufacturers/standings/${rallyId}`,
  );
  return manufacturer_standings ?? [];
};

export const getSeasonStandings = async (season: number): Promise<StandingEntry[]> => {
  const { standings } = await apiRequest<{ standings: StandingEntry[] }>(`/api/standings?season=${season}`);
  return standings ?? [];
};
