import type { Metadata } from 'next';
import Script from 'next/script';
import { pageMetadata } from '../../lib/seo';
import { siteUrl, SITE_PHONE_PRIMARY, SITE_PHONE_SECONDARY, SITE_EMAIL } from '../../lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Planner in Hathras | Customized Wedding Management | Eventkro',
  description: 'Looking for a wedding planner in Hathras? Eventkro provides customized wedding coordination, mandap decoration, Haldi, Mehendi, and Sangeet setups, and catering coordination across Hathras, Sasni, Sadabad, and Sikandra Rao.',
  path: '/wedding-planner-in-hathras',
  keywords: [
    'wedding planner in hathras',
    'wedding planning in hathras',
    'wedding decoration in hathras',
    'mandap decoration hathras',
    'haldi mehendi decoration hathras',
    'wedding management hathras',
    'wedding planner sasni',
    'wedding planner sadabad',
    'wedding planner sikandra rao',
  ],
  image: '/images/hathras/wedding-planner-in-hathras-hero.webp',
});

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does wedding planning pricing work with Eventkro in Hathras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Wedding planning in Hathras is quoted by requirement rather than by a preset package. The final estimate depends on the date, venue layout, number of functions, expected guest count, decor scope, sound and lighting needs, and catering arrangements. Eventkro first discusses these details and then shares an itemized custom quotation for approval.'
      }
    },
    {
      '@type': 'Question',
      name: 'Which parts of a wedding can families ask Eventkro to coordinate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Families can request coordination for Roka or engagement gatherings, Tel-Ban and Haldi functions, Mehendi seating, Sangeet staging, baraat movement, mandap setup, dining areas, and reception arrangements. The scope is confirmed according to the venue, available vendors, and the dates selected in Hathras City or nearby tehsils.'
      }
    },
    {
      '@type': 'Question',
      name: 'Can setup planning be arranged at a family-owned venue outside Hathras City?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, subject to confirmation of the location and logistics. Eventkro can review a lawn, banquet hall, community hall, farmhouse, or private residence and plan the layout around usable access points, power supply, weather protection, stage dimensions, and guest movement. Coverage details can be confirmed for Sasni, Sadabad, Sikandra Rao, and surrounding parts of Hathras district.'
      }
    },
    {
      '@type': 'Question',
      name: 'What should we know before confirming catering for a wedding in Hathras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Menu selection, service format, serving staff, equipment, and the number of counters should be finalized against the guest count and venue conditions. Vegetarian, North Indian, and live-counter formats can be discussed, but the exact menu and availability are confirmed with the assigned catering team before the booking is finalized.'
      }
    },
    {
      '@type': 'Question',
      name: 'Is it possible to book only mandap decor or sound setup?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The engagement is not limited to complete multi-day weddings. Families may request a single mandap setup, stage decor, lighting plan, microphone arrangement, meal coordination, or another defined service. Eventkro will clarify what is included in the scope and whether suitable vendors and equipment are available for the chosen date.'
      }
    },
    {
      '@type': 'Question',
      name: 'When should a Hathras wedding be discussed with the planning team?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Providing the tentative date and venue as early as possible leaves more time to compare layouts, prepare options, coordinate vendor availability, and confirm setup schedules. An earlier discussion is especially useful for important wedding-season dates, outdoor lawn functions, or celebrations spread across multiple locations in Hathras, Sasni, Sadabad, or Sikandra Rao.'
      }
    }
  ]
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteUrl('/')
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Wedding Planner in Hathras',
      item: siteUrl('/wedding-planner-in-hathras')
    }
  ]
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Wedding Planning and Coordination in Hathras',
  serviceType: 'Wedding Planning and Coordination',
  provider: {
    '@type': 'Organization',
    name: 'Eventkro',
    url: 'https://www.eventkro.in',
    telephone: [SITE_PHONE_PRIMARY, SITE_PHONE_SECONDARY],
    email: SITE_EMAIL,
    image: 'https://www.eventkro.in/favicon-512x512.png',
  },
  areaServed: [
    {
      '@type': 'City',
      name: 'Hathras',
      containedInPlace: {
        '@type': 'State',
        name: 'Uttar Pradesh'
      }
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Sasni'
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Sadabad'
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Sikandra Rao'
    }
  ],
  description: 'Customized wedding planning, ceremony coordination, mandap decoration, Haldi & Sangeet setups, sound, lighting, and catering coordination for weddings in Hathras, Sasni, Sadabad, and Sikandra Rao by Eventkro.',
};

export default function HathrasWeddingPlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script id="hathras-wedding-faq-schema" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>
      <Script id="hathras-wedding-breadcrumb-schema" type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </Script>
      <Script id="hathras-wedding-service-schema" type="application/ld+json">
        {JSON.stringify(serviceSchema)}
      </Script>
      {children}
    </>
  );
}
