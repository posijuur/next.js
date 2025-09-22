import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getRacketById, getAllRackets } from '../../../lib/data';

interface RacketPageProps {
  params: {
    id: string;
  };
}

export default function RacketPage({ params }: RacketPageProps) {
  const racketId = parseInt(params.id);
  const racket = getRacketById(racketId);

  if (!racket) {
    notFound();
  }

  const similarRackets = getAllRackets()
    .filter(r => r.brand.name === racket.brand.name && r.id !== racket.id)
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <nav className="flex items-center space-x-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-blue-600">
          Главная
        </Link>
        <span>/</span>
        <Link href="/rackets" className="hover:text-blue-600">
          Ракетки
        </Link>
        <span>/</span>
        <span className="text-gray-900">{racket.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative">
          <div className="aspect-square relative bg-white rounded-lg overflow-hidden shadow-lg">
            <Image
              src={racket.imageUrl}
              alt={racket.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {racket.top10 && (
              <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-2 rounded-full text-sm font-semibold">
                ТОП-10
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                {racket.brand.name}
              </span>
              <span className="text-gray-500 text-sm">{racket.year}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {racket.name}
            </h1>
          </div>

          <div className="prose prose-lg text-gray-600">
            <p>{racket.description}</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Характеристики</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Модель:</span>
                <span className="ml-2 font-medium">{racket.model}</span>
              </div>
              <div>
                <span className="text-gray-500">Год выпуска:</span>
                <span className="ml-2 font-medium">{racket.year}</span>
              </div>
              <div>
                <span className="text-gray-500">Бренд:</span>
                <span className="ml-2 font-medium">{racket.brand.name}</span>
              </div>
              <div>
                <span className="text-gray-500">Тип:</span>
                <span className="ml-2 font-medium">Теннисная ракетка</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-3xl font-bold text-gray-900">
                  ${racket.price}
                </div>
                <div className="text-sm text-gray-500">
                  Цена указана в долларах США
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {similarRackets.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Похожие ракетки от {racket.brand.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarRackets.map((similarRacket) => (
              <Link
                key={similarRacket.id}
                href={`/racket/${similarRacket.id}`}
                className="card group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={similarRacket.imageUrl}
                    alt={similarRacket.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {similarRacket.name}
                  </h3>
                  <div className="text-xl font-bold text-gray-900">
                    ${similarRacket.price}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function generateStaticParams() {
  const rackets = getAllRackets();
  return rackets.map((racket) => ({
    id: racket.id.toString(),
  }));
}

export function generateMetadata({ params }: RacketPageProps) {
  const racketId = parseInt(params.id);
  const racket = getRacketById(racketId);

  if (!racket) {
    return {
      title: 'Ракетка не найдена',
    };
  }

  return {
    title: `${racket.name} - TennisShop`,
    description: racket.description,
  };
}
