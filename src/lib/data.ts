import { Racket } from '../types/racket';
import { mockData } from '../../public/mock';

export function getAllRackets(): Racket[] {
  return mockData;
}

export function getRacketById(id: number): Racket | undefined {
  return mockData.find((racket) => racket.id === id);
}

export function getTopRackets(): Racket[] {
  return mockData.filter((racket) => racket.top10);
}

export function getRacketsByBrand(brandName: string): Racket[] {
  return mockData.filter(
    (racket) => racket.brand.name.toLowerCase() === brandName.toLowerCase()
  );
}

export function getBrands(): string[] {
  const brands = mockData.map((racket) => racket.brand.name);
  return [...new Set(brands)];
}
