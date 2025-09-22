import Link from 'next/link';
import Image from 'next/image';
import { Racket } from '../types/racket';

interface RacketCardProps {
  racket: Racket;
}

const RacketCard = ({ racket }: RacketCardProps) => {
  return (
    <Link href={`/racket/${racket.id}`} className="card group">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={racket.imageUrl}
          alt={racket.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {racket.top10 && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            ТОП-10
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
            {racket.brand.name}
          </span>
          <span className="text-gray-500 text-xs">{racket.year}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {racket.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {racket.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ${racket.price}
          </span>
          <button className="btn-primary text-sm">
            Подробнее
          </button>
        </div>
      </div>
    </Link>
  );
};

export default RacketCard;
