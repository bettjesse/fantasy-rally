import { apiRequest } from './api';
import type { Driver, Manufacturer, Rally } from './teamService';
import type { Result } from './resultsService';

export interface ResultInput {
  driver_id: number;
  position: number;
  super_sunday_pos: number;
  power_stage_pos: number;
  stage_wins: number;
  not_nominated: boolean;
}

export interface DriverInput {
  name: string;
  nationality: string;
  manufacturer_id: number | null;
  price: number;
  confirmed: boolean;
}

export interface ManufacturerInput {
  name: string;
  car: string;
  price: number;
  confirmed: boolean;
}

export interface RallyInput {
  name: string;
  country: string;
  season: number;
  round: number;
  start_date: string;
  end_date: string;
  stage_km_run: number;
  super_sunday_void: boolean;
}

export interface PriceMove {
  driver_id: number;
  name: string;
  team: string;
  points: number;
  expected: number;
  old_price: number;
  change: number;
  new_price: number;
}

export interface PriceReport {
  applied: boolean;
  moves: PriceMove[];
}

export const getPricePreview = async (rallyId: number): Promise<PriceReport> => {
  const { prices } = await apiRequest<{ prices: PriceReport }>(`/api/admin/rallies/${rallyId}/prices`);
  return prices;
};

export const applyPrices = async (rallyId: number): Promise<PriceReport> => {
  const { prices } = await apiRequest<{ prices: PriceReport }>(`/api/admin/rallies/${rallyId}/prices`, { method: 'POST' });
  return prices;
};

export const saveRallyResults = async (rallyId: number, results: ResultInput[]): Promise<Result[]> => {
  const data = await apiRequest<{ results: Result[] }>(`/api/admin/rallies/${rallyId}/results`, {
    method: 'POST',
    body: JSON.stringify({ results }),
  });
  return data.results ?? [];
};

export const deleteResult = async (rallyId: number, driverId: number): Promise<void> => {
  await apiRequest('/api/admin/results', {
    method: 'DELETE',
    body: JSON.stringify({ rally_id: rallyId, driver_id: driverId }),
  });
};

export const createDriver = async (input: DriverInput): Promise<void> => {
  await apiRequest('/api/admin/drivers', {
    method: 'POST',
    body: JSON.stringify(input),
  });
};

export const updateDriver = async (id: number, input: Partial<DriverInput>): Promise<Driver> => {
  const { driver } = await apiRequest<{ driver: Driver }>(`/api/admin/drivers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  return driver;
};

// The backend returns the bare manufacturer here (not wrapped), so callers just refetch.
export const createManufacturer = async (input: ManufacturerInput): Promise<void> => {
  await apiRequest('/api/admin/manufacturers', {
    method: 'POST',
    body: JSON.stringify(input),
  });
};

export const updateManufacturer = async (id: number, input: Partial<ManufacturerInput>): Promise<Manufacturer> => {
  const { manufacturer } = await apiRequest<{ manufacturer: Manufacturer }>(`/api/admin/manufacturers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  return manufacturer;
};

export const updateRally = async (id: number, input: Partial<RallyInput>): Promise<Rally> => {
  const { rally } = await apiRequest<{ rally: Rally }>(`/api/admin/rallies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  return rally;
};
