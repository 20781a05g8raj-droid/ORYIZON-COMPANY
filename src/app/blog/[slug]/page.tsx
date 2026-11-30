import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicBlogPostBySlug, getPublicBlogPosts } from '@/lib/data/public';
import { BlogPostClient } from '@/components/blog/BlogPostClient';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const revalidate = 3600;

export async function generateStaticParams() {
    const posts = await getPublicBlogPosts();
    return posts.map((p) => ({ slug: p.slug }));
}

interface Props {
    params: Promise<{ slug: string }>;
}

const BLOG_META_OVERRIDES: Record<
    string,
    { title: string; description: string }
> = {
    'moringa-water-on-empty-stomach-benefits': {
        title: 'Moringa Water on Empty Stomach: 7-Day Benefits',
        description:
            'Learn what happens when you drink moringa water on an empty stomach: 7-day morning routine, safe dosage, and key nutrition facts.',
    },
    '10-amazing-health-benefits-of-moringa-powder': {
        title: '10 Health Benefits of Organic Moringa Powder',
        description:
            'Explore 10 research-backed benefits of organic moringa oleifera leaf powder—from antioxidants and energy to daily nutrition.',
    },
    'how-to-include-moringa-in-your-daily-diet': {
        title: '15+ Ways to Use Moringa Powder in Your Daily Diet',
        description:
            'Discover 15+ easy ways to add moringa powder to water, smoothies, and meals, including daily dosage and timing tips.',
    },
};

function toIsoWithIstOffset(dateInput?: string | null, fallbackIso = '2026-08-21T00:00:00+05:30'): string {
    if (!dateInput) return fallbackIso;
    const parsed = new Date(dateInput);
    if (Number.isNaN(parsed.getTime())) return fallbackIso;
    const yyyy = parsed.getUTCFullYear();
    const mm = String(parsed.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(parsed.getUTCDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T00:00:00+05:30`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPublicBlogPostBySlug(slug);

    if (!post) {
        return {
            title: 'Article Not Found',
            description: 'The requested health & wellness article could not be found.',
            robots: { index: false, follow: true },
        };
    }

    const override = BLOG_META_OVERRIDES[slug];
    const seoTitle = override?.title || post.title;
    const rawDesc =
        override?.description ||
        post.excerpt ||
        `Read our complete guide on ${post.title}.`;
    const seoDescription =
        rawDesc.length > 155 ? `${rawDesc.slice(0, 152)}...` : rawDesc;

    const canonicalUrl = `${SITE_URL}/blog/${slug}`;
    const ogImage = absoluteUrl(post.image || '/images/blog/moringa-hero.png');

    return {
        title: seoTitle,
        description: seoDescription,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: `${seoTitle} | Oryizon`,
            description: seoDescription,
            url: canonicalUrl,
            siteName: 'Oryizon',
            locale: 'en_IN',
            type: 'article',
            publishedTime: toIsoWithIstOffset(post.date || post.created_at),
            authors: [post.author || 'Dr. Priya Sharma'],
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${seoTitle} | Oryizon`,
            description: seoDescription,
            images: [ogImage],
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = await getPublicBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const allPosts = await getPublicBlogPosts();
    const relatedPosts = allPosts
        .filter((p) => p.slug !== post.slug)
        .slice(0, 3);

    const ogImage = absoluteUrl(post.image || '/images/blog/moringa-hero.png');
    const publishedIso = toIsoWithIstOffset(post.date || post.created_at, '2026-02-10T00:00:00+05:30');
    const modifiedIso = toIsoWithIstOffset(
        post.updated_at || post.date || post.created_at,
        publishedIso
    );

    const cleanTopicKeywords = (post.tags || [])
        .filter(
            (t) =>
                !t.toLowerCase().includes('buy organic moringa') &&
                !t.toLowerCase().includes('powder price') &&
                !t.toLowerCase().includes('in nepal') &&
                !t.toLowerCase().includes('in bihar') &&
                !t.toLowerCase().includes('250g') &&
                !t.toLowerCase().includes('500g')
        )
        .slice(0, 8)
        .join(', ');

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${SITE_URL}/blog/${slug}#article`,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/blog/${slug}`,
        },
        headline: post.title,
        description:
            post.excerpt ||
            'Evidence-backed health and nutrition guide on pure organic moringa leaf powder.',
        image: [ogImage],
        datePublished: publishedIso,
        dateModified: modifiedIso,
        author: {
            '@type': 'Person',
            name: post.author || 'Dr. Priya Sharma',
            jobTitle: 'Holistic Nutritionist & Ayurvedic Researcher',
            url: `${SITE_URL}/authors/priya-sharma`,
        },
        publisher: {
            '@id': `${SITE_URL}/#organization`,
        },
        keywords: cleanTopicKeywords || post.category,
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
            {
                '@type': 'ListItem',
                position: 3,
                name: post.title,
                item: `${SITE_URL}/blog/${slug}`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <BlogPostClient
                initialSlug={slug}
                initialPost={post}
                initialRelatedPosts={relatedPosts}
            />
        </>
    );
}
