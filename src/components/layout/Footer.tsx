/**
 * Footer Component
 * Comprehensive site footer with links, newsletter, and social icons.
 */
import React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { siteConfig, type Locale } from '@/config/site';
import { Reveal } from '@/components/motion';

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const locale = useLocale() as Locale;

  const quickLinks = [
    { href: '/', label: tn('home') },
    { href: '/services', label: tn('services') },
    { href: '/blog', label: tn('blog') },
    { href: '/contact', label: tn('contact') },
  ];

  const serviceLinks = [
    { href: '/services/custom-software-development', label: locale === 'ar' ? 'تطوير البرمجيات' : 'Software Development' },
    { href: '/services/cloud-infrastructure', label: locale === 'ar' ? 'البنية السحابية' : 'Cloud Infrastructure' },
    { href: '/services/cybersecurity', label: locale === 'ar' ? 'الأمن السيبراني' : 'Cybersecurity' },
    { href: '/services/data-analytics', label: locale === 'ar' ? 'تحليلات البيانات' : 'Data Analytics' },
  ];

  const legalLinks = [
    { href: '/legal', label: locale === 'ar' ? 'الحلول القانونية' : 'Legal Solutions' },
    { href: '/legal/product', label: locale === 'ar' ? 'ليجال إيدج برو' : 'LegalEdge Pro' },
    { href: '/privacy', label: t('privacyPolicy') },
  ];

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <Reveal className="lg:col-span-2" intensity="subtle">
            <Link href="/" className="flex items-center gap-1 mb-4 group">
              <div className="relative w-10 h-10 flex items-center justify-center  duration-200 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-white"
                  style={{
                    maskImage: 'url("/logo.png")',
                    maskSize: 'contain', 
                    maskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskImage: 'url("/logo.png")',
                    WebkitMaskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    padding: '4px'
                  }}
                />
              </div>
              <span className="text-lg font-bold text-white">
                {siteConfig.name[locale]}
              </span>
            </Link>
            <p className="text-neutral-400 leading-relaxed mb-6 max-w-sm">
              {t('description')}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal intensity="subtle" delay={0.05}>
            <h3 className="text-white font-semibold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Services */}
          <Reveal intensity="subtle" delay={0.1}>
            <h3 className="text-white font-semibold mb-4">{t('services')}</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Legal */}
          <Reveal intensity="subtle" delay={0.15}>
            <h3 className="text-white font-semibold mb-4">{t('legal')}</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4" intensity="subtle">
          <p className="text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} {siteConfig.name[locale]}. {t('copyright')}
          </p>
          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <Link href="/privacy" className="hover:text-white transition-colors">{t('privacyPolicy')}</Link>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
