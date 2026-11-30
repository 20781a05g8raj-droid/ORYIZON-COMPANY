import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { getPublicProducts, getPublicBlogPosts } from '@/lib/data/public';

export const revalidate = 3600;

function parseSafeDate(value?: string | null): Date {
    if (!value) return new Date('2026-08-21T00:00:00+05:30');
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime())
        ? new Date('2026-08-21T00:00:00+05:30')
        : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_URL;
    const defaultSiteLastMod = new Date('2026-08-21T00:00:00+05:30');

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/products`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'daily',
            priority: 0.95,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'daily',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/faq`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/shipping-returns`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/authors/priya-sharma`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/disclaimer`,
            lastModified: defaultSiteLastMod,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];

    const [activeProducts, publishedPosts] = await Promise.all([
        getPublicProducts(),
        getPublicBlogPosts(),
    ]);

    const productEntries: MetadataRoute.Sitemap = activeProducts.map((product) => {
        let priority = 0.8;
        let changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly';

        if (product.slug === 'organic-moringa-powder-250g') {
            priority = 1.0;
            changeFrequency = 'daily';
        } else if (product.slug === 'organic-moringa-powder-500g') {
            priority = 0.95;
            changeFrequency = 'daily';
        } else if (product.slug === 'organic-moringa-powder-100g') {
            priority = 0.9;
            changeFrequency = 'daily';
        }

        return {
            url: `${baseUrl}/products/${product.slug}`,
            lastModified: parseSafeDate(product.updated_at || product.created_at),
            changeFrequency,
            priority,
        };
    });

    const blogEntries: MetadataRoute.Sitemap = publishedPosts.map((post) => {
        let priority = 0.8;
        if (post.slug === 'moringa-water-on-empty-stomach-benefits') {
            priority = 0.9;
        } else if (
            post.slug === '10-amazing-health-benefits-of-moringa-powder' ||
            post.slug === 'how-to-include-moringa-in-your-daily-diet'
        ) {
            priority = 0.85;
        }

        return {
            url: `${baseUrl}/blog/${post.slug}`,
            lastModified: parseSafeDate(post.updated_at || post.date || post.created_at),
            changeFrequency: 'weekly',
            priority,
        };
    });

    return [...staticPages, ...productEntries, ...blogEntries];
}
