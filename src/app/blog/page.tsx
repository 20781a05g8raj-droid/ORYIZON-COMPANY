import type { Metadata } from 'next';
import { BlogListClient } from '@/components/blog/BlogListClient';
import { getPublicBlogPosts } from '@/lib/data/public';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Moringa Health, Nutrition & Wellness Blog',
    description:
        'Read evidence-backed guides on organic moringa powder benefits, morning routines, dosage, and daily recipes from Oryizon.',
    alternates: {
        canonical: `${SITE_URL}/blog`,
    },
    openGraph: {
        title: 'Moringa Health, Nutrition & Wellness Blog | Oryizon',
        description:
            'Read evidence-backed guides on organic moringa powder benefits, morning routines, dosage, and daily recipes from Oryizon.',
        url: `${SITE_URL}/blog`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
        images: [
            {
                url: `${SITE_URL}/images/og-default.jpg`,
                width: 1200,
                height: 630,
                alt: 'Oryizon Moringa Health & Nutrition Blog',
            },
        ],
    },
};

export default async function BlogPage() {
    const posts = await getPublicBlogPosts();
    const categories = ['All', ...new Set(posts.map((p) => p.category))];

    const collectionJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/blog#collection`,
        url: `${SITE_URL}/blog`,
        name: 'Oryizon Moringa Health, Nutrition & Wellness Blog',
        description:
            'Research-backed articles on organic moringa leaf powder benefits, dosage, recipes, and daily wellness.',
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: posts.length,
            itemListElement: posts.map((post, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${SITE_URL}/blog/${post.slug}`,
                name: post.title,
                image: absoluteUrl(post.image || '/images/blog/moringa-hero.png'),
            })),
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
                name: 'Blog',
                item: `${SITE_URL}/blog`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <BlogListClient initialPosts={posts} initialCategories={categories} />
        </>
    );
}
