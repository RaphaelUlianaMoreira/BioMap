'use client';

import { useI18n } from '@/lib/i18n';

export default function QuizPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-2xl py-16 text-center">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Quiz
      </h1>
      <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
        {t('quiz.comingSoon')}
      </p>
      <p className="mt-2 text-slate-500 dark:text-slate-500">
        Modo educativo em desenvolvimento.
      </p>
    </div>
  );
}
