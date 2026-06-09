/**
 * Legal Solutions Overview Page
 * Presents the legal technology division and product sections without the product hero.
 */
import React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Badge, Icon } from '@/components/ui';
import { Reveal, TextReveal } from '@/components/motion';
import type { Locale } from '@/config/site';
import type { Metadata } from 'next';
import ProductSections from './product/ProductSections';

export const metadata: Metadata = {
  title: 'Legal Technology Solutions',
};

export default function LegalOverviewPage() {
  const t = useTranslations('legal');
  const locale = useLocale() as Locale;

  return (
    <>
      {/* Hero */}
      <section className="cinematic-hero relative overflow-hidden bg-gradient-to-br from-primary-950 to-primary-800 text-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal direction="down" intensity="bold">
          <Badge variant="secondary" size="md" className="mb-6">
            <Icon name="scale" size={16} className="inline-block me-1 align-text-bottom" />{' '}
            {locale === 'ar' ? 'تقنية قانونية' : 'Legal Technology'}
          </Badge>
          </Reveal>
          <TextReveal as="h1" text={t('overviewTitle')} className="text-4xl md:text-5xl lg:text-6xl font-extrabold" />
          <Reveal delay={0.12} intensity="bold">
            <p className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              {t('overviewSubtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      <ProductSections locale={locale} showFeatures={false} />
    </>
  );
}
