import type { Metadata } from 'next';
import { AlertTriangle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Health & Supplement Disclaimer',
    description:
        'Important FSSAI supplement disclaimer, medical guidance, and product usage safety notes for Oryizon moringa products.',
    alternates: {
        canonical: `${SITE_URL}/disclaimer`,
    },
    openGraph: {
        title: 'Health & Supplement Disclaimer | Oryizon',
        description:
            'Important FSSAI supplement disclaimer, medical guidance, and product usage safety notes for Oryizon moringa products.',
        url: `${SITE_URL}/disclaimer`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default function DisclaimerPage() {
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
                name: 'Disclaimer',
                item: `${SITE_URL}/disclaimer`,
            },
        ],
    };

    return (
        <div className="min-h-screen pt-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            {/* Hero */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-heading text-4xl font-bold text-white">
                        Health &amp; Supplement Disclaimer
                    </h1>
                    <p className="text-white/85 mt-2">
                        Important FSSAI supplement safety &amp; usage information
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Important Notice */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                        <div className="flex items-start gap-4">
                            <AlertTriangle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                            <div>
                                <h2 className="font-semibold text-yellow-900 mb-2 text-lg">
                                    Not for Medicinal Use
                                </h2>
                                <p className="text-yellow-800 text-sm leading-relaxed">
                                    Oryizon Organic Moringa Leaf Powder is a plant-based food and health supplement marketed under Indian Food Safety and Standards Authority of India (FSSAI) nutraceutical guidelines. It is not intended to diagnose, mitigate, treat, cure, or prevent any disease, and should not be used as a substitute for a varied diet or prescribed medical care.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="prose prose-lg">
                        <h2>FSSAI Nutraceutical &amp; Health Supplement Compliance</h2>
                        <p>
                            In alignment with the Food Safety and Standards (Health Supplements, Nutraceuticals, Food for Special Dietary Use, Food for Special Medical Purpose, Functional Food and Novel Food) Regulations, 2016:
                        </p>
                        <ul>
                            <li>Oryizon Moringa Leaf Powder is a whole-leaf botanical food supplement intended for daily nutritional support</li>
                            <li>Do not exceed the recommended daily usage stated on the product pouch (typically 3g–10g / ½ to 2 teaspoons daily for adults)</li>
                            <li>Nutritional profiles naturally vary slightly across agricultural harvests</li>
                            <li>Individual results depend on overall diet, hydration, sleep, and lifestyle</li>
                        </ul>

                        <h2>Consult a Healthcare Professional</h2>
                        <p>We strongly advise consulting a qualified physician before use if you:</p>
                        <ul>
                            <li>Are pregnant, trying to conceive, or breastfeeding</li>
                            <li>Are taking prescription medications for diabetes (blood sugar), hypertension (blood pressure), or thyroid conditions</li>
                            <li>Have a chronic liver, kidney, or autoimmune condition</li>
                            <li>Experience any unexpected digestive or allergic reaction (discontinue use immediately)</li>
                        </ul>

                        <h2>Allergy &amp; Manufacturing Precautions</h2>
                        <p>
                            Our moringa powder is 100% pure <em>Moringa oleifera</em> leaf powder with no added fillers, artificial colors, or preservatives. However, if you have severe food sensitivities, please inspect the batch label carefully before consumption.
                        </p>

                        <h2>Age Restrictions</h2>
                        <p>
                            Our moringa leaf powder is intended for adult use and children above 12 years of age unless otherwise directed by a pediatrician. Keep tightly sealed and out of reach of young children.
                        </p>

                        <h2>Storage &amp; Batch Verification</h2>
                        <p>
                            Store in a cool, dry place away from direct sunlight and moisture. Reseal the pouch immediately after each use, and do not consume if the tamper-evident seal is broken on arrival. Batch FSSAI details and third-party Certificate of Analysis (CoA) documentation are available on every pack or on request via our support team.
                        </p>

                        <h2>Contact for Product &amp; Safety Queries</h2>
                        <p>
                            For batch verification, CoA requests, or product usage questions, contact us at:
                        </p>
                        <ul>
                            <li>Email: {SITE_CONFIG.email}</li>
                            <li>Phone / WhatsApp: {SITE_CONFIG.phone}</li>
                            <li>Operations Office: {SITE_CONFIG.address}</li>
                        </ul>

                        <p className="text-sm text-[var(--color-text-muted)] mt-8">
                            This disclaimer was last updated in August 2026 and applies to all products sold by {SITE_CONFIG.name}.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
