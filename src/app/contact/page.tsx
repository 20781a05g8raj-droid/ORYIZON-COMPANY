import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Contact Oryizon Support — India & Nepal',
    description:
        'Reach Oryizon customer care by phone, WhatsApp (+91 8969124404), or email, or visit our Raxaul, Bihar distribution office.',
    alternates: {
        canonical: `${SITE_URL}/contact`,
    },
    openGraph: {
        title: 'Contact Oryizon Support — India & Nepal | Oryizon',
        description:
            'Reach Oryizon customer care by phone, WhatsApp (+91 8969124404), or email, or visit our Raxaul, Bihar distribution office.',
        url: `${SITE_URL}/contact`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default function ContactPage() {
    const contactJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${SITE_URL}/contact#page`,
        url: `${SITE_URL}/contact`,
        name: 'Contact Oryizon Support — India & Nepal',
        mainEntity: {
            '@id': `${SITE_URL}/#organization`,
        },
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${SITE_URL}/`,
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Contact',
                item: `${SITE_URL}/contact`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <ContactClient />
        </>
    );
}
