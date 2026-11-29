import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createLeague,
  deleteLeague,
  getLeague,
  getMyLeagues,
  joinLeague,
  leaveLeague,
} from '../services/leagueService';
import type { League } from '../services/leagueService';
import { ApiException } from '../services/api';

export const useMyLeagues = () => useQuery({ queryKey: ['leagues'], queryFn: getMyLeagues });

export const useLeague = (id: number, rallyId?: number) =>
  useQuery({
    queryKey: ['league', id, rallyId ?? 'season'],
    queryFn: () => getLeague(id, rallyId),
    enabled: id > 0,
    retry: (count, error) => !(error instanceof ApiException && error.status < 500) && count < 2,
  });

const useLeagueMutation = <TVariables, TData>(fn: (variables: TVariables) => Promise<TData>) => {
  const queryClient = useQueryClient();
  return useMutation<TData, ApiException, TVariables>({
    mutationFn: fn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leagues'] });
      queryClient.invalidateQueries({ queryKey: ['league'] });
    },
  });
};

export const useCreateLeague = () => useLeagueMutation<string, League>(createLeague);
export const useJoinLeague = () => useLeagueMutation<string, League>(joinLeague);
export const useLeaveLeague = () => useLeagueMutation<number, void>(leaveLeague);
export const useDeleteLeague = () => useLeagueMutation<number, void>(deleteLeague);
