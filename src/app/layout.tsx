import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'TennisShop - Профессиональные теннисные ракетки',
  description: 'Каталог профессиональных теннисных ракеток от ведущих брендов Wilson, Head, Yonex, Babolat',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head />
      <body className="min-h-screen flex flex-col bg-gray-50" suppressHydrationWarning={true}>
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
