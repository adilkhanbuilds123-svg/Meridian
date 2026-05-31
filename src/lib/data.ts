export const CONSTANTS = {
  eua_price_eur: 75.36,
  markup_2026: 1.10,
};

export type Sector = {
  name: string;
  direct_ef: number;
  indirect_ef: number;
};

export const SECTORS: Record<string, Sector> = {
  "7206": { name: "Iron", direct_ef: 1.85, indirect_ef: 0 },
  "7601": { name: "Aluminium", direct_ef: 1.2, indirect_ef: 6.5 },
  "2523": { name: "Cement", direct_ef: 0.82, indirect_ef: 0.15 },
  "3102": { name: "Fertilizers", direct_ef: 1.4, indirect_ef: 0 },
  "2804": { name: "Hydrogen", direct_ef: 9.1, indirect_ef: 0 },
};

export function getSectorIds(): string[] {
  return Object.keys(SECTORS);
}

export function calculateLiability(mass: number, sectorId: string, euaPriceOverride?: number): number {
  const sector = SECTORS[sectorId];
  if (!sector) return 0;
  const price = euaPriceOverride ?? CONSTANTS.eua_price_eur;
  return mass * (sector.direct_ef + sector.indirect_ef) * CONSTANTS.markup_2026 * price;
}
