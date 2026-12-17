export const MAX_DRIVERS = 4;
export const MAX_BUDGET = 100;
export const MAX_PER_TEAM = 2;

type HasManufacturer = { manufacturer_id: number | null };

// Drivers without a manufacturer don't count towards any team's limit
export const teamCount = (driver: HasManufacturer, picked: HasManufacturer[]) =>
  driver.manufacturer_id === null ? 0 : picked.filter((d) => d.manufacturer_id === driver.manufacturer_id).length;

export const overTeamLimit = (picked: HasManufacturer[]) => picked.some((d) => teamCount(d, picked) > MAX_PER_TEAM);

export const formatPrice = (price: number) => `$${price}M`;

export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
