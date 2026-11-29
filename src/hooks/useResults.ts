import { useQuery } from '@tanstack/react-query';
import {
  getRallyResults,
  getRallyLeaderboard,
  getManufacturerStandings,
  getSeasonStandings,
} from '../services/resultsService';

export const useRallyResults = (rallyId: number) =>
  useQuery({ queryKey: ['results', rallyId], queryFn: () => getRallyResults(rallyId), enabled: rallyId > 0 });

export const useRallyLeaderboard = (rallyId: number) =>
  useQuery({ queryKey: ['leaderboard', rallyId], queryFn: () => getRallyLeaderboard(rallyId), enabled: rallyId > 0 });

export const useManufacturerStandings = (rallyId: number) =>
  useQuery({
    queryKey: ['manufacturer-standings', rallyId],
    queryFn: () => getManufacturerStandings(rallyId),
    enabled: rallyId > 0,
  });

export const useSeasonStandings = (season: number) =>
  useQuery({ queryKey: ['standings', season], queryFn: () => getSeasonStandings(season) });
