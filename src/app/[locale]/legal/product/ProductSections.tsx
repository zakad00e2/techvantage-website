import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Section, SectionHeader, Card, Button, Icon } from '@/components/ui';
import { AnimatedCounter, Reveal, Stagger } from '@/components/motion';
import { getPricingPlans } from '@/content/pricing';
import { getFAQs } from '@/content/faq';
import type { Locale } from '@/config/site';
import FAQSection from './FAQSection';
import PricingToggle from './PricingToggle';

interface ProductSectionsProps {
  locale: Locale;
  showFeatures?: boolean;
}

export default function ProductSections({ locale, showFeatures = true }: ProductSectionsProps) {
  const t = useTranslations('legal');

  const plans = getPricingPlans();
  const faqs = getFAQs();

  const features = [
    {
      icon: 'clipboard-list',
      title: locale === 'ar' ? 'إدارة القضايا' : 'Case Management',
      desc: locale === 'ar'
        ? 'تتبع كل قضية من القبول حتى الإغلاق مع جداول زمنية وملاحظات ومهام آلية.'
        : 'Track every case from intake to closure with timelines, notes, and automated tasks.',
    },
    {
      icon: 'file-text',
      title: locale === 'ar' ? 'أتمتة المستندات' : 'Document Automation',
      desc: locale === 'ar'
        ? 'أنشئ العقود والمذكرات والمستندات القانونية في ثوان باستخدام قوالب ذكية.'
        : 'Generate contracts, memos, and legal documents in seconds with smart templates.',
    },
    {
      icon: 'timer',
      title: locale === 'ar' ? 'تتبع الوقت والفوترة' : 'Time & Billing',
      desc: locale === 'ar'
        ? 'تتبع الوقت تلقائيًا مع فوترة مرنة ومحاسبة أمانات ودفع إلكتروني.'
        : 'Automatic time tracking with flexible billing, trust accounting, and online payments.',
    },
    {
      icon: 'users',
      title: locale === 'ar' ? 'بوابة العملاء' : 'Client Portal',
      desc: locale === 'ar'
        ? 'بوابة آمنة للعملاء لمتابعة قضاياهم وتبادل المستندات والتواصل.'
        : 'Secure client portal for case updates, document sharing, and communication.',
    },
    {
      icon: 'calendar',
      title: locale === 'ar' ? 'التقويم والمواعيد' : 'Calendar & Deadlines',
      desc: locale === 'ar'
        ? 'لا تفوّت أي موعد نهائي مع تقويم متكامل وتنبيهات ذكية ومزامنة.'
        : 'Never miss a deadline with integrated calendar, smart alerts, and sync capabilities.',
    },
    {
      icon: 'bar-chart-2',
      title: locale === 'ar' ? 'التحليلات والتقارير' : 'Analytics & Reports',
      desc: locale === 'ar'
        ? 'لوحات تحليلية تفاعلية لقياس الأداء وتحسين الإنتاجية وزيادة الإيرادات.'
        : 'Interactive dashboards to measure performance, improve productivity, and grow revenue.',
    },
  ];

  const benefits = [
    {
      stat: '3x',
      title: locale === 'ar' ? 'زيادة الإنتاجية' : 'Productivity Increase',
      desc: locale === 'ar'
        ? 'تعامل مع المزيد من القضايا بنفس الفريق من خلال أتمتة المهام المتكررة.'
        : 'Handle more cases with the same team by automating repetitive tasks.',
    },
    {
      stat: '40%',
      title: locale === 'ar' ? 'وقت أقل في الإدارة' : 'Less Admin Time',
      desc: locale === 'ar'
        ? 'قلل الوقت المستهلك في المهام الإدارية وركز على العمل القانوني الفعلي.'
        : 'Reduce time spent on admin tasks and focus on actual legal work.',
    },
    {
      stat: '60%',
      title: locale === 'ar' ? 'فوترة أسرع' : 'Faster Billing',
      desc: locale === 'ar'
        ? 'حسّن تدفق الإيرادات مع فوترة تلقائية وتتبع وقت دقيق.'
        : 'Improve cash flow with automated billing and accurate time tracking.',
    },
    {
      stat: '99.9%',
      title: locale === 'ar' ? 'وقت تشغيل مضمون' : 'Uptime Guaranteed',
      desc: locale === 'ar'
        ? 'بنية تحتية سحابية موثوقة مع نسخ احتياطي تلقائي وأمان على مستوى البنوك.'
        : 'Reliable cloud infrastructure with automatic backups and bank-grade security.',
    },
  ];

  const comparisonFeatures = [
    { name: locale === 'ar' ? 'إدارة القضايا' : 'Case Management', us: true, competitor1: true, competitor2: true },
    { name: locale === 'ar' ? 'أتمتة المستندات' : 'Document Automation', us: true, competitor1: false, competitor2: true },
    { name: locale === 'ar' ? 'دعم عربي كامل (RTL)' : 'Full Arabic RTL Support', us: true, competitor1: false, competitor2: false },
    { name: locale === 'ar' ? 'بوابة العملاء' : 'Client Portal', us: true, competitor1: true, competitor2: false },
    { name: locale === 'ar' ? 'تتبع الوقت' : 'Time Tracking', us: true, competitor1: true, competitor2: true },
    { name: locale === 'ar' ? 'محاسبة الأمانات' : 'Trust Accounting', us: true, competitor1: false, competitor2: true },
    { name: locale === 'ar' ? 'واجهة API مفتوحة' : 'Open API', us: true, competitor1: false, competitor2: false },
    { name: locale === 'ar' ? 'نشر محلي' : 'On-Premise Option', us: true, competitor1: false, competitor2: false },
    { name: locale === 'ar' ? 'دعم على مدار الساعة' : '24/7 Support', us: true, competitor1: false, competitor2: true },
  ];

  return (
    <>
      {showFeatures && (
        <Section background="white" padding="lg">
          <SectionHeader title={t('featuresTitle')} subtitle={t('featuresSubtitle')} />
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} padding="lg" hover>
                <Icon name={feature.icon} size={40} className="text-primary-600 mb-4" />
                <h3 className="text-lg font-bold text-neutral-900">{feature.title}</h3>
                <p className="mt-2 text-neutral-600">{feature.desc}</p>
              </Card>
            ))}
          </Stagger>
        </Section>
      )}

      <Section background="light" padding="lg">
        <SectionHeader title={t('benefitsTitle')} subtitle={t('benefitsSubtitle')} />
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center">
              <AnimatedCounter
                value={benefit.stat}
                className="block text-5xl font-extrabold text-primary-600 mb-3"
              />
              <h3 className="text-lg font-bold text-neutral-900">{benefit.title}</h3>
              <p className="mt-2 text-neutral-600 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </Stagger>
      </Section>

      <Section background="light" padding="lg" id="pricing">
        <SectionHeader title={t('pricingTitle')} subtitle={t('pricingSubtitle')} />
        <PricingToggle plans={plans} locale={locale} />
      </Section>

      <Section background="white" padding="lg">
        <SectionHeader title={t('comparisonTitle')} subtitle={t('comparisonSubtitle')} />
        <Reveal className="overflow-x-auto" intensity="subtle">
          <table className="w-full max-w-4xl mx-auto">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="text-start py-4 px-4 text-neutral-700 font-semibold">
                  {locale === 'ar' ? 'الميزة' : 'Feature'}
                </th>
                <th className="py-4 px-4 text-center">
                  <span className="text-primary-600 font-bold">{t('productName')}</span>
                </th>
                <th className="py-4 px-4 text-center text-neutral-500">
                  {locale === 'ar' ? 'المنافس أ' : 'Competitor A'}
                </th>
                <th className="py-4 px-4 text-center text-neutral-500">
                  {locale === 'ar' ? 'المنافس ب' : 'Competitor B'}
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? 'bg-neutral-50' : ''}>
                  <td className="py-3 px-4 font-medium text-neutral-700">{row.name}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-green-600 text-lg">✓</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {row.competitor1 ? (
                      <span className="text-green-600 text-lg">✓</span>
                    ) : (
                      <span className="text-neutral-300 text-lg">✕</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {row.competitor2 ? (
                      <span className="text-green-600 text-lg">✓</span>
                    ) : (
                      <span className="text-neutral-300 text-lg">✕</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      <Section background="white" padding="lg">
        <SectionHeader title={t('faqTitle')} subtitle={t('faqSubtitle')} />
        <div className="max-w-3xl mx-auto">
          <FAQSection faqs={faqs} locale={locale} />
        </div>
      </Section>

      <Section background="gradient" padding="lg">
        <Reveal className="text-center max-w-3xl mx-auto" intensity="bold">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {t('ctaTitle')}
          </h2>
          <p className="mt-4 text-lg text-white/80">{t('ctaSubtitle')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="white" size="lg">{t('ctaCta')}</Button>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                {t('contactSales')}
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex items-center justify-center gap-6 text-white/60 text-sm">
            <span>✓ {locale === 'ar' ? 'تجربة مجانية 14 يوم' : '14-day free trial'}</span>
            <span>✓ {locale === 'ar' ? 'بدون بطاقة ائتمان' : 'No credit card'}</span>
            <span>✓ {locale === 'ar' ? 'إلغاء في أي وقت' : 'Cancel anytime'}</span>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
