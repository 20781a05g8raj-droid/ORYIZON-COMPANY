import type { Metadata } from 'next';
import { ProductsClient } from '@/components/products/ProductsClient';
import { getPublicProducts } from '@/lib/data/public';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Shop Organic Moringa Powder (100g, 250g, 500g)',
    description:
        'Browse 100% pure organic moringa powder packs (100g, 250g, 500g). Lab-tested quality with free shipping on orders over ₹499.',
    alternates: {
        canonical: `${SITE_URL}/products`,
    },
    openGraph: {
        title: 'Shop Organic Moringa Powder (100g, 250g, 500g) | Oryizon',
        description:
            'Browse 100% pure organic moringa powder packs (100g, 250g, 500g). Lab-tested quality with free shipping on orders over ₹499.',
        url: `${SITE_URL}/products`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
        images: [
            {
                url: `${SITE_URL}/images/og-default.jpg`,
                width: 1200,
                height: 630,
                alt: 'Oryizon Organic Moringa Powder Packs',
            },
        ],
    },
};

export default async function ProductsPage() {
    const products = await getPublicProducts();

    const collectionJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/products#collection`,
        url: `${SITE_URL}/products`,
        name: 'Oryizon Organic Moringa Powder Collection',
        description:
            '100% pure shade-dried organic moringa leaf powder available in 100g, 250g, and 500g value packs.',
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: products.length,
            itemListElement: products.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${SITE_URL}/products/${product.slug}`,
                name: product.name,
                image: absoluteUrl(product.images?.[0] || '/images/products/product-1.png'),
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
                name: 'Products',
                item: `${SITE_URL}/products`,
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
            <ProductsClient initialProducts={products} />
        </>
    );
}
