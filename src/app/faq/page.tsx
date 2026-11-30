import type { Metadata } from 'next';
import { FaqClient } from '@/components/faq/FaqClient';
import { getPublicFAQs } from '@/lib/data/public';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Moringa Powder FAQs — Usage, Safety & Shipping',
    description:
        'Answers to common questions about moringa powder dosage, safety, organic certification, shipping rates, and 7-day returns.',
    alternates: {
        canonical: `${SITE_URL}/faq`,
    },
    openGraph: {
        title: 'Moringa Powder FAQs — Usage, Safety & Shipping | Oryizon',
        description:
            'Answers to common questions about moringa powder dosage, safety, organic certification, shipping rates, and 7-day returns.',
        url: `${SITE_URL}/faq`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default async function FAQPage() {
    const faqs = await getPublicFAQs();
    const categories = [...new Set(faqs.map((f) => f.category))];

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
                name: 'FAQ',
                item: `${SITE_URL}/faq`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <FaqClient initialFaqs={faqs} initialCategories={categories} />
        </>
    );
}
