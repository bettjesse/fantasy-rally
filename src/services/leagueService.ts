import { apiRequest } from './api';
import type { StandingEntry } from './resultsService';

export interface League {
  id: number;
  name: string;
  code: string;
  owner_id: number;
  season: number;
  members: number;
  created_at?: string;
}

export interface LeagueDetail {
  league: League;
  standings: StandingEntry[];
}

export const getMyLeagues = async (): Promise<League[]> => {
  const { leagues } = await apiRequest<{ leagues: League[] }>('/api/leagues');
  return leagues ?? [];
};

export const getLeague = async (id: number, rallyId?: number): Promise<LeagueDetail> => {
  const query = rallyId ? `?rally_id=${rallyId}` : '';
  const data = await apiRequest<LeagueDetail>(`/api/leagues/${id}${query}`);
  return { league: data.league, standings: data.standings ?? [] };
};

export const createLeague = async (name: string): Promise<League> => {
  const { league } = await apiRequest<{ league: League }>('/api/leagues', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
  return league;
};

export const joinLeague = async (code: string): Promise<League> => {
  const { league } = await apiRequest<{ league: League }>('/api/leagues/join', {
    method: 'POST',
    body: JSON.stringify({ code }),
  });
  return league;
};

export const leaveLeague = async (id: number): Promise<void> => {
  await apiRequest(`/api/leagues/${id}/leave`, { method: 'POST' });
};

export const deleteLeague = async (id: number): Promise<void> => {
  await apiRequest(`/api/leagues/${id}`, { method: 'DELETE' });
};
