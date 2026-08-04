import type { Metadata, Viewport } from 'next'
import { serif, sans } from './fonts'
import { ThemeProvider, ThemeBootstrapScript } from '@/components/ThemeProvider'
import { CommandPaletteProvider } from '@/components/command/CommandPaletteProvider'
import { MouseSpotlight } from '@/components/MouseSpotlight'
import { TileSounds } from '@/components/TileSounds'
import { PERSON, SOCIALS, CREDENTIALS } from '@/lib/content'
import './globals.css'

const SITE_URL = 'https://andrey-esipov.github.io'
const TITLE = `${PERSON.fullName} — ${PERSON.role} at ${PERSON.company}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s · ${PERSON.fullName}`,
  },
  description: PERSON.intro,
  applicationName: PERSON.fullName,
  authors: [{ name: PERSON.fullName, url: SITE_URL }],
  creator: PERSON.fullName,
  publisher: PERSON.fullName,
  keywords: [
    'Andrey Esipov',
    'Principal Product Manager',
    'Microsoft',
    'OneDrive',
    'product management',
    'file sync',
    'AI product',
    'Rallo',
    'Droplet',
    'Nashville',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    firstName: PERSON.firstName,
    lastName: PERSON.lastName,
    username: 'andreyesipov',
    title: TITLE,
    description: PERSON.intro,
    url: SITE_URL,
    siteName: PERSON.fullName,
    locale: 'en_US',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `${PERSON.fullName} — ${PERSON.role}, ${PERSON.company}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: PERSON.intro,
    site: '@andreyesipov',
    creator: '@andreyesipov',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/icon.png', sizes: '256x256', type: 'image/png' }],
    shortcut: '/icon.png',
    apple: [{ url: '/icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  category: 'technology',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EFE6' },
    { media: '(prefers-color-scheme: dark)', color: '#15110D' },
  ],
}

/** Person structured data, driven entirely from lib/content so it can't drift. */
function personJsonLd() {
  const sameAs = SOCIALS.map((s) => s.href).filter((href) => /^https?:\/\//.test(href))
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSON.fullName,
    givenName: PERSON.firstName,
    familyName: PERSON.lastName,
    jobTitle: PERSON.role,
    description: PERSON.intro,
    url: SITE_URL,
    image: `${SITE_URL}${PERSON.avatar}`,
    email: PERSON.email,
    worksFor: {
      '@type': 'Organization',
      name: PERSON.company,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nashville',
      addressRegion: 'TN',
      addressCountry: 'US',
    },
    alumniOf: CREDENTIALS.map((c) => ({
      '@type': 'CollegeOrUniversity',
      name: c.school,
    })),
    knowsAbout: [
      'Product Management',
      'File Sync',
      'Artificial Intelligence',
      'Semantic Search',
      'iOS Development',
    ],
    sameAs,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <head>
        <ThemeBootstrapScript />
        <script
          type="application/ld+json"
          // JSON.stringify output is safe to inject; no user-controlled input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white focus:shadow-lg focus:outline-none"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MouseSpotlight />
          <TileSounds />
          <CommandPaletteProvider>
            <div id="main-content">{children}</div>
          </CommandPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
