import { apiRequest } from './api';

export type SimEventKind = 'puncture' | 'mistake' | 'off' | 'crash' | 'restart' | 'lead';

export interface SimEvent {
  kind: SimEventKind;
  driver_id: number;
  time_lost?: number; // seconds
}

export interface SimStage {
  number: number;
  km: number;
  super_sunday: boolean;
  power_stage: boolean;
  winner_id: number;
  leader_id: number;
  events: SimEvent[];
}

export interface SimPoints {
  overall: number;
  super_sunday: number;
  power_stage: number;
  total: number;
}

export interface SimClassified {
  driver_id: number;
  position: number; // 0 = retired
  super_sunday_pos: number;
  power_stage_pos: number;
  total_time: number;
  gap: number;
  stage_wins: number;
  retired_on: number;
  points: SimPoints;
}

export interface Simulation {
  seed: string;
  rally: { stages: SimStage[]; classification: SimClassified[] };
  team: { drivers: SimClassified[]; captain_id?: number; manufacturer_points: number; total: number };
  summary: {
    runs: number;
    avg_points: number;
    best: number;
    worst: number;
    drivers: { driver_id: number; win_pct: number; podium_pct: number; avg_points: number }[];
  };
}

export interface SimulateInput {
  rally_id: number;
  manufacturer_id: number;
  driver_ids: number[];
  captain_id?: number;
}

export const simulate = async (data: SimulateInput): Promise<Simulation> => {
  const { simulation } = await apiRequest<{ simulation: Simulation }>('/api/simulate', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return simulation;
};
