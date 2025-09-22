import Link from 'next/link';
import { getTopRackets } from '../lib/data';
import RacketCard from '../components/RacketCard';

export default function HomePage() {
  const topRackets = getTopRackets();

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            ТОП-10 ракеток
          </h2>
          <Link
            href="/rackets"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Смотреть все →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRackets.map((racket) => (
            <RacketCard key={racket.id} racket={racket} />
          ))}
        </div>
      </section>
    </div>
  );
}