import React from 'react';
import { SITE_URL } from '@/lib/site';
import type { ProductWithVariants } from '@/types/database';

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What are the benefits of moringa powder?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Moringa powder helps support immunity, energy levels, digestion, and overall health due to its high nutrient content."
            }
        },
        {
            "@type": "Question",
            "name": "When is the best time to take moringa powder?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The best time to take moringa powder is in the morning on an empty stomach or with meals."
            }
        },
        {
            "@type": "Question",
            "name": "Can moringa powder boost immunity?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, moringa powder contains antioxidants and nutrients that help support a healthy immune system."
            }
        },
        {
            "@type": "Question",
            "name": "Is moringa good for weight management?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Moringa powder may support metabolism and nutrition, which can help in healthy weight management."
            }
        },
        {
            "@type": "Question",
            "name": "What is Moringa Powder?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Moringa powder is made from dried moringa leaves and is rich in essential vitamins, minerals, antioxidants, and plant protein that support immunity and daily wellness."
            }
        },
        {
            "@type": "Question",
            "name": "Is Moringa Powder Safe for Daily Use?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, moringa powder is safe for daily use when consumed in recommended amounts. It is a natural superfood widely used for its health benefits."
            }
        }
    ]
};

interface StructuredDataProps {
    products?: ProductWithVariants[];
}

export function StructuredData({ products }: StructuredDataProps) {
    const defaultItems = [
        {
            url: `${SITE_URL}/products/organic-moringa-powder-100g`,
            name: 'Organic Moringa Powder - 100g',
        },
        {
            url: `${SITE_URL}/products/organic-moringa-powder-250g`,
            name: 'Organic Moringa Powder - 250g',
        },
        {
            url: `${SITE_URL}/products/organic-moringa-powder-500g`,
            name: 'Organic Moringa Powder - 2x 250g Packets',
        },
    ];

    const listItems =
        products && products.length > 0
            ? products.map((p) => ({
                  url: `${SITE_URL}/products/${p.slug}`,
                  name: p.name,
              }))
            : defaultItems;

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${SITE_URL}/#bestsellers`,
        "name": "Oryizon Organic Moringa Products",
        "numberOfItems": listItems.length,
        "itemListElement": listItems.map((item, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "url": item.url,
            "name": item.name,
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
            />
        </>
    );
}
