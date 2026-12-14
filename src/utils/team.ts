export const MAX_DRIVERS = 5;
export const MAX_BUDGET = 100;

export const formatPrice = (price: number) => `$${price}M`;

export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
