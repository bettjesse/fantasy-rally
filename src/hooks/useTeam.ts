import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getRallies, getDrivers, getManufacturers, createTeam, getUserTeam, getUserTeams } from '../services/teamService';
import type { CreateTeamInput } from '../services/teamService';
import { ApiException } from '../services/api';

// Fetch all rallies
export const useRallies = () => {
  return useQuery({
    queryKey: ['rallies'],
    queryFn: getRallies,
  });
};

// Fetch all drivers
export const useDrivers = () => {
  return useQuery({
    queryKey: ['drivers'],
    queryFn: getDrivers,
  });
};

// Fetch all manufacturers
export const useManufacturers = () => {
  return useQuery({
    queryKey: ['manufacturers'],
    queryFn: getManufacturers,
  });
};

// Fetch user's team for a specific rally
export const useUserTeam = (rallyId: number) => {
  return useQuery({
    queryKey: ['team', rallyId],
    queryFn: () => getUserTeam(rallyId),
    enabled: !!rallyId, // Only fetch if rallyId is provided
    retry: false, // Don't retry 404 errors - they're expected when user hasn't created a team
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    meta: {
      errorMessage: 'Failed to load team', // Only show this message for non-404 errors
    },
  });
};

// Fetch all user's teams
export const useUserTeams = () => {
  return useQuery({
    queryKey: ['teams'],
    queryFn: getUserTeams,
  });
};

// Create team mutation
export const useCreateTeam = () => {
  const queryClient = useQueryClient();
  
  return useMutation<{ message: string; team: any }, ApiException, CreateTeamInput>({
    mutationFn: createTeam,
    onSuccess: (data, variables) => {
      console.log('Team created successfully:', data);
      // Invalidate team queries to refetch
      queryClient.invalidateQueries({ queryKey: ['team', variables.rally_id] });
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
    onError: (error) => {
      console.error('Team creation failed:', error.message);
    },
  });
};
