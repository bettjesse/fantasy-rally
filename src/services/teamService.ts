import { apiRequest, ApiException } from './api';

export interface Rally {
  id: number;
  season: number;
  round: number;
  name: string;
  country: string;
  start_date: string;
  end_date: string;
  stage_km_run: number; // 0 = full distance
  super_sunday_void: boolean;
  created_at: string;
  updated_at: string;
}

export interface Driver {
  id: number;
  name: string;
  nationality: string;
  manufacturer_id: number | null;
  team: string;
  price: number;
  // How much the price moved after the latest rally
  price_change: number;
  confirmed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Manufacturer {
  id: number;
  name: string;
  car: string;
  price: number;
  confirmed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TeamDriver {
  team_id: number;
  driver_id: number;
  driver: Driver;
}

export interface Team {
  id: number;
  user_id: number;
  rally_id: number;
  manufacturer_id: number;
  manufacturer: Manufacturer;
  team_drivers: TeamDriver[];
  captain_id: number | null;
  points: number;
  created_at: string;
  updated_at: string;
}

export interface TeamSelection {
  manufacturer_id: number;
  driver_ids: number[];
  captain_id: number | null;
}

export interface CreateTeamInput extends TeamSelection {
  rally_id: number;
}

export const getRallies = async (): Promise<Rally[]> => {
  const { rallies } = await apiRequest<{ rallies: Rally[] }>('/api/rallies');
  return rallies ?? [];
};

export const getRally = async (id: number): Promise<Rally> => {
  const { rally } = await apiRequest<{ rally: Rally }>(`/api/rallies/${id}`);
  return rally;
};

export const getDrivers = async (): Promise<Driver[]> => {
  const { drivers } = await apiRequest<{ drivers: Driver[] }>('/api/drivers');
  return drivers ?? [];
};

export const getManufacturers = async (): Promise<Manufacturer[]> => {
  const { manufacturers } = await apiRequest<{ manufacturers: Manufacturer[] }>('/api/manufacturers');
  return manufacturers ?? [];
};

export const createTeam = async (data: CreateTeamInput): Promise<Team> => {
  const { team } = await apiRequest<{ team: Team }>('/api/teams', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return team;
};

export const updateTeam = async (rallyId: number, data: TeamSelection): Promise<Team> => {
  const { team } = await apiRequest<{ team: Team }>(`/api/teams/rally/${rallyId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return team;
};

/** Returns null when the user has no team for the rally yet. */
export const getUserTeam = async (rallyId: number): Promise<Team | null> => {
  try {
    const { team } = await apiRequest<{ team: Team }>(`/api/teams/rally/${rallyId}`);
    return team;
  } catch (error) {
    if (error instanceof ApiException && error.status === 404) return null;
    throw error;
  }
};

export const getUserTeams = async (): Promise<Team[]> => {
  const { teams } = await apiRequest<{ teams: Team[] }>('/api/teams');
  return teams ?? [];
};

export const autofillTeam = async (rallyId: number, manufacturerId: number): Promise<number[]> => {
  const { driver_ids } = await apiRequest<{ driver_ids: number[] }>('/api/teams/autofill', {
    method: 'POST',
    body: JSON.stringify({ rally_id: rallyId, manufacturer_id: manufacturerId }),
  });
  return driver_ids ?? [];
};
