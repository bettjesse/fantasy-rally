import { apiRequest } from './api';

// Types
export interface Rally {
  id: number;
  name: string;
  location: string;
  start_date: string;
  end_date: string;
  status: string;
}

export interface Driver {
  id: number;
  name: string;
  team: string;
  price: number;
  nationality?: string;
  manufacturer_id?: number;
  points?: number;
  created_at: string;
  updated_at: string;
}

export interface Manufacturer {
  id: number;
  name: string;
  price: number;
  created_at: string;
  updated_at: string;
}

export interface Team {
  id: number;
  user_id: number;
  rally_id: number;
  manufacturer_id: number;
  manufacturer: Manufacturer;
  team_drivers: TeamDriver[];
  points: number;
  created_at: string;
  updated_at: string;
}

export interface TeamDriver {
  team_id: number;
  driver_id: number;
  driver: Driver;
  created_at: string;
  is_starter?: boolean;
  is_captain?: boolean;
}

export interface CreateTeamInput {
  rally_id: number;
  manufacturer_id: number;
  driver_ids: number[];
}

// API Functions
export const getRallies = async (): Promise<Rally[]> => {
  const response = await apiRequest<Rally[] | { rallies: Rally[] }>('/api/rallies', {
    method: 'GET',
  });
  // Handle both array and wrapped object response
  return Array.isArray(response) ? response : response.rallies || [];
};

export const getDrivers = async (): Promise<Driver[]> => {
  const response = await apiRequest<Driver[] | { drivers: Driver[] }>('/api/drivers', {
    method: 'GET',
  });
  // Handle both array and wrapped object response
  return Array.isArray(response) ? response : response.drivers || [];
};

export const getManufacturers = async (): Promise<Manufacturer[]> => {
  const response = await apiRequest<Manufacturer[] | { manufacturers: Manufacturer[] }>('/api/manufacturers', {
    method: 'GET',
  });
  // Handle both array and wrapped object response
  return Array.isArray(response) ? response : response.manufacturers || [];
};

export const createTeam = async (data: CreateTeamInput): Promise<{ message: string; team: Team }> => {
  return apiRequest<{ message: string; team: Team }>('/api/teams', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const getUserTeam = async (rallyId: number): Promise<{ team: Team }> => {
  return apiRequest<{ team: Team }>(`/api/teams/rally/${rallyId}`, {
    method: 'GET',
  });
};

export const getUserTeams = async (): Promise<Team[]> => {
  const response = await apiRequest<Team[] | { teams: Team[] }>('/api/teams', {
    method: 'GET',
  });
  // Handle both array and wrapped object response
  return Array.isArray(response) ? response : response.teams || [];
};
