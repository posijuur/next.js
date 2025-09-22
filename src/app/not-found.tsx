import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <div className="text-gray-400 text-8xl mb-8">🎾</div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        404 - Страница не найдена
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        К сожалению, запрашиваемая страница не найдена. 
        Возможно, она была перемещена или удалена.
      </p>
      <div className="space-x-4">
        <Link
          href="/"
          className="btn-primary"
        >
          На главную
        </Link>
        <Link
          href="/rackets"
          className="btn-secondary"
        >
          Каталог ракеток
        </Link>
      </div>
    </div>
  );
}
