/**
 * Contact Page
 * Contact form and company info.
 */
import React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Section, Card, Icon } from '@/components/ui';
import { Reveal, Stagger, TextReveal } from '@/components/motion';
import { siteConfig, type Locale } from '@/config/site';
import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale() as Locale;

  const contactInfo = [
    {
      icon: 'map-pin',
      title: t('addressTitle'),
      content: siteConfig.contact.address[locale],
    },
    {
      icon: 'mail',
      title: t('emailTitle'),
      content: siteConfig.contact.email,
    },
    {
      icon: 'phone',
      title: t('phoneTitle'),
      content: siteConfig.contact.phone,
    },
    {
      icon: 'clock',
      title: t('hoursTitle'),
      content: t('hoursText'),
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="cinematic-hero relative overflow-hidden bg-gradient-to-br from-primary-950 to-primary-800 text-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <TextReveal as="h1" text={t('title')} className="text-4xl md:text-5xl lg:text-6xl font-extrabold" />
          <Reveal delay={0.12} intensity="bold">
            <p className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Content */}
      <Section background="white" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <Reveal className="lg:col-span-3" intensity="subtle">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">{t('formTitle')}</h2>
            <ContactForm />
          </Reveal>

          {/* Info Sidebar */}
          <Reveal className="lg:col-span-2" intensity="subtle" delay={0.08}>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">{t('infoTitle')}</h2>
            <Stagger className="space-y-6" intensity="subtle">
              {contactInfo.map((info) => (
                <Card key={info.title} padding="md" className="flex items-start gap-4">
                  <Icon name={info.icon} size={24} className="text-primary-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-neutral-900">{info.title}</h3>
                    <p className="text-neutral-600 mt-1">{info.content}</p>
                  </div>
                </Card>
              ))}
            </Stagger>

          </Reveal>
        </div>
      </Section>
    </>
  );
}
