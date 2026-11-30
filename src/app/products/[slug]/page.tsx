import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
    getPublicProductBySlug,
    getPublicProducts,
    getPublicProductReviews,
} from '@/lib/data/public';
import { ProductDetailClient } from '@/components/products/ProductDetailClient';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const revalidate = 3600;

export async function generateStaticParams() {
    const products = await getPublicProducts();
    return products.map((p) => ({ slug: p.slug }));
}

interface Props {
    params: Promise<{ slug: string }>;
}

function getPackMeta(slug: string, name: string, price: number) {
    const lowerSlug = slug.toLowerCase();
    const lowerName = name.toLowerCase();

    if (lowerSlug.includes('500g') || lowerName.includes('500g') || lowerName.includes('2x')) {
        return {
            title: `Organic Moringa Powder - 500g Value Pack (₹${price})`,
            description: `Save 25% on our 500g (2x 250g) organic moringa powder pack at ₹${price} with free shipping. Lab-tested, FSSAI certified purity.`,
        };
    }
    if (lowerSlug.includes('250g') || lowerName.includes('250g')) {
        return {
            title: `Organic Moringa Powder - 250g Best Seller (₹${price})`,
            description: `Buy 250g organic moringa leaf powder at ₹${price}. Shade-dried, FSSAI certified & lab tested for daily energy and wellness.`,
        };
    }
    if (lowerSlug.includes('100g') || lowerName.includes('100g')) {
        return {
            title: `Organic Moringa Powder - 100g Trial Pack (₹${price})`,
            description: `Try 100g pure organic moringa leaf powder at ₹${price}. Shade-dried, FSSAI certified & lab tested. Fast delivery across India & Nepal.`,
        };
    }

    return {
        title: `${name} (₹${price})`,
        description: `Shop ${name} at ₹${price}. 100% pure shade-dried organic moringa leaf powder, lab-tested & FSSAI certified across India & Nepal.`,
    };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = await getPublicProductBySlug(slug);

    if (!product) {
        return {
            title: 'Product Not Found',
            description: 'The requested organic moringa product could not be found.',
            robots: { index: false, follow: true },
        };
    }

    const price = Number(product.price) || 299;
    const { title: seoTitle, description: seoDescription } = getPackMeta(
        slug,
        product.name,
        price
    );

    const productImages =
        product.images && product.images.length > 0
            ? product.images.map((img) => absoluteUrl(img))
            : [`${SITE_URL}/images/products/product-1.png`];

    const canonicalUrl = `${SITE_URL}/products/${slug}`;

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
            type: 'website',
            images: [
                {
                    url: productImages[0],
                    width: 1000,
                    height: 1000,
                    alt: `${seoTitle} - Oryizon`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${seoTitle} | Oryizon`,
            description: seoDescription,
            images: [productImages[0]],
        },
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = await getPublicProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const [allProducts, reviews] = await Promise.all([
        getPublicProducts(),
        getPublicProductReviews(product.id),
    ]);

    const relatedProducts = allProducts
        .filter((p) => p.id !== product.id)
        .slice(0, 3);

    const packOptions = [...allProducts]
        .filter((p) => p.slug.includes('organic-moringa-powder'))
        .sort((a, b) => Number(a.price) - Number(b.price));

    const price = Number(product.price) || 299;
    const productImages =
        product.images && product.images.length > 0
            ? product.images.map((img) => absoluteUrl(img))
            : [`${SITE_URL}/images/products/product-1.png`];

    const shippingCost = price >= 499 ? 0 : 50;
    const reviewCount = reviews.length;
    const avgRating =
        reviewCount > 0
            ? Number(
                  (
                      reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
                  ).toFixed(1)
              )
            : null;

    const productJsonLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${SITE_URL}/products/${slug}#product`,
        name: product.name,
        image: productImages,
        description:
            product.description ||
            product.short_description ||
            '100% Pure Shade-Dried Organic Moringa Oleifera Leaf Powder',
        sku: `ORY-${slug.toUpperCase()}`,
        mpn: `ORYIZON-${slug.toUpperCase()}`,
        brand: {
            '@type': 'Brand',
            name: 'Oryizon',
        },
        offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/products/${slug}`,
            priceCurrency: 'INR',
            price: price,
            priceValidUntil: '2027-12-31',
            itemCondition: 'https://schema.org/NewCondition',
            availability: product.in_stock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            seller: {
                '@id': `${SITE_URL}/#organization`,
            },
            hasMerchantReturnPolicy: {
                '@id': `${SITE_URL}/#return-policy`,
            },
            shippingDetails: {
                '@type': 'OfferShippingDetails',
                shippingRate: {
                    '@type': 'MonetaryAmount',
                    value: shippingCost,
                    currency: 'INR',
                },
                shippingDestination: [
                    {
                        '@type': 'DefinedRegion',
                        addressCountry: 'IN',
                    },
                    {
                        '@type': 'DefinedRegion',
                        addressCountry: 'NP',
                    },
                ],
                deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: {
                        '@type': 'QuantitativeValue',
                        minValue: 1,
                        maxValue: 2,
                        unitCode: 'DAY',
                    },
                    transitTime: {
                        '@type': 'QuantitativeValue',
                        minValue: 3,
                        maxValue: 10,
                        unitCode: 'DAY',
                    },
                },
            },
        },
    };

    if (reviewCount > 0 && avgRating !== null) {
        productJsonLd.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: avgRating,
            reviewCount: reviewCount,
            bestRating: 5,
            worstRating: 1,
        };
    }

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
            {
                '@type': 'ListItem',
                position: 3,
                name: product.name,
                item: `${SITE_URL}/products/${slug}`,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <ProductDetailClient
                initialSlug={slug}
                initialProduct={product}
                initialRelatedProducts={relatedProducts}
                initialReviews={reviews}
                packOptions={packOptions}
            />
        </>
    );
}
