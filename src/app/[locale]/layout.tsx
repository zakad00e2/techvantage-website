/**
 * Locale Layout
 * Wraps all pages with the correct locale, direction (RTL/LTR),
 * header, footer, and internationalization provider.
 */
import React from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { MotionProvider } from '@/components/motion';
import { siteConfig } from '@/config/site';
import { generateOrganizationSchema, generateWebsiteSchema } from '@/lib/structured-data';
import type { Metadata } from 'next';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/**
 * Generate static params for locales at build time.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Dynamic metadata per locale.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  await params;
  const loc = 'ar';
  return {
    title: {
      default: `${siteConfig.name[loc]} — ${siteConfig.description[loc]}`,
      template: `%s | ${siteConfig.name[loc]}`,
    },
    description: siteConfig.description[loc],
    keywords: [...siteConfig.keywords[loc]],
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: siteConfig.name[loc],
      description: siteConfig.description[loc],
      url: siteConfig.url,
      siteName: siteConfig.name[loc],
      locale: 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.name[loc],
      description: siteConfig.description[loc],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `${siteConfig.url}/ar`,
      languages: {
        ar: `${siteConfig.url}/ar`,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale
  if (locale !== routing.defaultLocale) {
    notFound();
  }

  const messages = await getMessages();
  const dir = 'rtl';

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        {/* Google Fonts — Inter + IBM Plex Sans Arabic */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Structured Data — JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>
            <ScrollToTop />
            <Header />
            <main className="flex-1 pt-16 md:pt-20">
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
