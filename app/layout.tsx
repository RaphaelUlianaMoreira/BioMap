import type { Metadata } from 'next';
import './globals.css';
import { I18nProvider } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'BioExplorer Brasil — Plataforma Interativa de Biodiversidade',
  description:
    'Explore a fauna e a flora brasileira através de um mapa interativo e catálogo de espécies. Para estudantes, educadores e entusiastas da natureza.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <I18nProvider>
          <Header />
          <main className="container mx-auto px-4 py-6">{children}</main>
        </I18nProvider>
      </body>
    </html>
  );
}
