'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import type { Locale } from '@/types';

const navItems = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/mapa', labelKey: 'nav.map' },
  { href: '/catalogo', labelKey: 'nav.catalog' },
  { href: '/quiz', labelKey: 'nav.quiz' },
] as const;

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useI18n();

  return (
    <header
      role="banner"
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-bold text-emerald-700 focus-ring rounded dark:text-emerald-400"
        >
          BioExplorer Brasil
        </Link>

        <nav aria-label="Navegação principal" className="flex items-center gap-6">
          {navItems.map(({ href, labelKey }) => (
            <Link
              key={href}
              href={href}
              className={`rounded px-3 py-2 text-sm font-medium transition focus-ring ${
                pathname === href
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {t(labelKey)}
            </Link>
          ))}

          <div className="relative ml-2 flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-600 dark:bg-slate-800">
            <span className="sr-only">{t('nav.language')}</span>
            <button
              type="button"
              onClick={() => setLocale('pt-BR')}
              className={`rounded px-3 py-1.5 text-sm font-medium transition focus-ring ${
                locale === 'pt-BR'
                  ? 'bg-white text-emerald-700 shadow dark:bg-slate-700 dark:text-emerald-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
              aria-pressed={locale === 'pt-BR'}
              aria-label="Português"
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded px-3 py-1.5 text-sm font-medium transition focus-ring ${
                locale === 'en'
                  ? 'bg-white text-emerald-700 shadow dark:bg-slate-700 dark:text-emerald-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
              aria-pressed={locale === 'en'}
              aria-label="English"
            >
              EN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
