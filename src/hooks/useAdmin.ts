import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createDriver,
  createManufacturer,
  deleteResult,
  saveRallyResults,
  updateDriver,
  updateManufacturer,
  updateRally,
} from '../services/adminService';
import type { DriverInput, ManufacturerInput, RallyInput, ResultInput } from '../services/adminService';
import type { Result } from '../services/resultsService';
import { ApiException } from '../services/api';

// Scores feed every leaderboard/standings view, so refresh them all after results change
const SCORE_QUERY_KEYS = ['results', 'leaderboard', 'manufacturer-standings', 'standings', 'league', 'leagues', 'team', 'teams'];

export const useSaveResults = () => {
  const queryClient = useQueryClient();
  return useMutation<Result[], ApiException, { rallyId: number; results: ResultInput[]; removedDriverIds: number[] }>({
    mutationFn: async ({ rallyId, results, removedDriverIds }) => {
      for (const driverId of removedDriverIds) {
        await deleteResult(rallyId, driverId);
      }
      return results.length > 0 ? saveRallyResults(rallyId, results) : [];
    },
    onSettled: () => {
      SCORE_QUERY_KEYS.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));
    },
  });
};

export const useCreateDriver = () => {
  const queryClient = useQueryClient();
  return useMutation<void, ApiException, DriverInput>({
    mutationFn: createDriver,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['drivers'] }),
  });
};

export const useUpdateDriver = () => {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiException, { id: number; input: Partial<DriverInput> }>({
    mutationFn: ({ id, input }) => updateDriver(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['drivers'] }),
  });
};

export const useCreateManufacturer = () => {
  const queryClient = useQueryClient();
  return useMutation<void, ApiException, ManufacturerInput>({
    mutationFn: createManufacturer,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['manufacturers'] }),
  });
};

export const useUpdateManufacturer = () => {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiException, { id: number; input: Partial<ManufacturerInput> }>({
    mutationFn: ({ id, input }) => updateManufacturer(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['manufacturers'] });
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
};

export const useUpdateRally = () => {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiException, { id: number; input: Partial<RallyInput> }>({
    mutationFn: ({ id, input }) => updateRally(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rallies'] });
      queryClient.invalidateQueries({ queryKey: ['rally'] });
    },
  });
};
