import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getRallies,
  getRally,
  getDrivers,
  getManufacturers,
  createTeam,
  updateTeam,
  getUserTeam,
  getUserTeams,
  autofillTeam,
} from '../services/teamService';
import type { CreateTeamInput, Team } from '../services/teamService';
import { ApiException } from '../services/api';
import { simulate } from '../services/simulationService';
import type { SimulateInput, Simulation } from '../services/simulationService';

export const useRallies = () => useQuery({ queryKey: ['rallies'], queryFn: getRallies });

export const useRally = (id: number) =>
  useQuery({ queryKey: ['rally', id], queryFn: () => getRally(id), enabled: id > 0 });

export const useDrivers = () => useQuery({ queryKey: ['drivers'], queryFn: getDrivers });

export const useManufacturers = () => useQuery({ queryKey: ['manufacturers'], queryFn: getManufacturers });

// Resolves to null when the user has no team for this rally
export const useUserTeam = (rallyId: number) =>
  useQuery({
    queryKey: ['team', rallyId],
    queryFn: () => getUserTeam(rallyId),
    enabled: rallyId > 0,
    refetchOnWindowFocus: false,
  });

export const useUserTeams = (enabled = true) =>
  useQuery({ queryKey: ['teams'], queryFn: getUserTeams, enabled });

const useInvalidateTeams = () => {
  const queryClient = useQueryClient();
  return (rallyId: number) => {
    queryClient.invalidateQueries({ queryKey: ['team', rallyId] });
    queryClient.invalidateQueries({ queryKey: ['teams'] });
    queryClient.invalidateQueries({ queryKey: ['leaderboard', rallyId] });
  };
};

export const useCreateTeam = () => {
  const invalidate = useInvalidateTeams();
  return useMutation<Team, ApiException, CreateTeamInput>({
    mutationFn: createTeam,
    onSuccess: (_data, variables) => invalidate(variables.rally_id),
  });
};

export const useUpdateTeam = () => {
  const invalidate = useInvalidateTeams();
  return useMutation<Team, ApiException, CreateTeamInput>({
    mutationFn: ({ rally_id, ...selection }) => updateTeam(rally_id, selection),
    onSuccess: (_data, variables) => invalidate(variables.rally_id),
  });
};

export const useAutofillTeam = () =>
  useMutation<number[], ApiException, { rallyId: number; manufacturerId: number }>({
    mutationFn: ({ rallyId, manufacturerId }) => autofillTeam(rallyId, manufacturerId),
  });

export const useSimulation = () =>
  useMutation<Simulation, ApiException, SimulateInput>({ mutationFn: simulate });
