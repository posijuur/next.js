'use client';

import { useState, useMemo } from 'react';
import { getAllRackets, getBrands } from '../../lib/data';
import RacketCard from '../../components/RacketCard';

export default function RacketsPage() {
  const allRackets = getAllRackets();
  const brands = getBrands();
  
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredAndSortedRackets = useMemo(() => {
    let filtered = allRackets;

    if (selectedBrand !== 'all') {
      filtered = filtered.filter(racket => racket.brand.name === selectedBrand);
    }

    if (searchQuery) {
      filtered = filtered.filter(racket =>
        racket.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        racket.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year':
          return b.year - a.year;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [allRackets, selectedBrand, sortBy, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Каталог ракеток
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Профессиональные теннисные ракетки от ведущих мировых брендов.
          Найдите идеальную ракетку для вашего стиля игры.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Поиск
            </label>
            <input
              type="text"
              id="search"
              placeholder="Найти ракетку..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
              Бренд
            </label>
            <select
              id="brand"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Все бренды</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
              Сортировка
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">По названию</option>
              <option value="price-asc">По цене (возрастание)</option>
              <option value="price-desc">По цене (убывание)</option>
              <option value="year">По году выпуска</option>
            </select>
          </div>
        </div>
      </div>

      <div className="text-gray-600">
        Найдено ракеток: <span className="font-semibold">{filteredAndSortedRackets.length}</span>
      </div>

      {filteredAndSortedRackets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedRackets.map((racket) => (
            <RacketCard key={racket.id} racket={racket} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🎾</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Ракетки не найдены
          </h3>
          <p className="text-gray-500">
            Попробуйте изменить параметры поиска или фильтры
          </p>
        </div>
      )}
    </div>
  );
}
