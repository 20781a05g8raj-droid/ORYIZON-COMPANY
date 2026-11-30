import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Leaf, Heart, Award, Users, ShieldCheck, FileCheck2 } from 'lucide-react';
import { CERTIFICATIONS, SITE_CONFIG } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'About Oryizon — Farm-to-Pack Organic Moringa',
    description:
        'Learn how Oryizon sources shade-dried organic moringa from South Indian farms and ships lab-tested superfoods from Raxaul, Bihar.',
    alternates: {
        canonical: `${SITE_URL}/about`,
    },
    openGraph: {
        title: 'About Oryizon — Farm-to-Pack Organic Moringa | Oryizon',
        description:
            'Learn how Oryizon sources shade-dried organic moringa from South Indian farms and ships lab-tested superfoods from Raxaul, Bihar.',
        url: `${SITE_URL}/about`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default function AboutPage() {
    const aboutJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: 'About Oryizon — Farm-to-Pack Organic Moringa',
        description:
            'How Oryizon sources shade-dried organic moringa from South Indian farms and delivers across India, Bihar & Nepal.',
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
                name: 'About Us',
                item: `${SITE_URL}/about`,
            },
        ],
    };

    return (
        <div className="min-h-screen pt-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl mx-auto text-center text-white">
                        <span className="text-[var(--color-accent)] font-medium uppercase tracking-wider text-sm">
                            Our Story
                        </span>
                        <h1 className="font-heading text-4xl md:text-6xl font-bold mt-4 mb-6">
                            Bringing Nature&apos;s Best <br />
                            <span className="text-[var(--color-accent)]">To Your Doorstep</span>
                        </h1>
                        <p className="text-xl text-white/85">
                            Pure, shade-dried organic moringa sourced from South India and fulfilled from Raxaul, Bihar across India and Nepal.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-[var(--color-accent)] font-medium uppercase tracking-wider text-sm">
                                Our Mission
                            </span>
                            <h2 className="font-heading text-4xl font-bold mt-2 mb-6">
                                Empowering Health Through{' '}
                                <span className="text-[var(--color-primary)]">Nature</span>
                            </h2>
                            <div className="space-y-4 text-[var(--color-text-light)] text-lg">
                                <p>
                                    Oryizon was founded with a simple mission: to make the incredible
                                    benefits of Moringa accessible to everyone. Known as the &quot;Miracle Tree,&quot;
                                    Moringa has been used for centuries in traditional Ayurvedic medicine
                                    and is recognized globally as one of nature&apos;s most nutrient-dense
                                    superfoods.
                                </p>
                                <p>
                                    We partner directly with certified organic farms in South India, where
                                    Moringa trees have thrived for generations. Every step of our process—from
                                    hand harvesting to shade drying, lab verification, and moisture-barrier packaging at our Singhpur Haraiya, Raxaul, Bihar operations hub—is carefully controlled to preserve potency and purity.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { icon: <Leaf size={32} />, title: '100% Organic', desc: 'Certified organic farms' },
                                { icon: <Heart size={32} />, title: 'Pure & Natural', desc: 'No additives or fillers' },
                                { icon: <Award size={32} />, title: 'Lab Tested', desc: 'Third-party batch testing' },
                                { icon: <Users size={32} />, title: 'India & Nepal', desc: 'Direct Raxaul dispatch' },
                            ].map((item, index) => (
                                <div key={index} className="p-6 bg-[var(--color-cream)] rounded-2xl">
                                    <div className="w-14 h-14 bg-[var(--color-primary)] text-white rounded-xl flex items-center justify-center mb-4">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-heading font-semibold text-lg mb-1">{item.title}</h3>
                                    <p className="text-sm text-[var(--color-text-light)]">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Farm to Powder Journey */}
            <section className="py-20 bg-[var(--color-cream)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[var(--color-accent)] font-medium uppercase tracking-wider text-sm">
                            Our Process
                        </span>
                        <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
                            From Farm to Your Table
                        </h2>
                        <p className="text-[var(--color-text-light)] max-w-2xl mx-auto text-lg">
                            Every step is carefully monitored to ensure the highest quality product.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-[var(--color-primary)] -translate-y-1/2" />

                        <div className="grid lg:grid-cols-5 gap-8">
                            {[
                                { step: '01', title: 'Organic Farming', desc: 'Moringa grown without pesticides on certified organic farms in South India', icon: '🌱' },
                                { step: '02', title: 'Hand Harvesting', desc: 'Leaves carefully hand-picked at peak nutrition by experienced farmers', icon: '✋' },
                                { step: '03', title: 'Shade Drying', desc: 'Low-temperature shade drying preserves chlorophyll and heat-sensitive vitamins', icon: '☀️' },
                                { step: '04', title: 'Lab Testing', desc: 'Every batch screened by third-party labs for microbial safety and purity', icon: '🔬' },
                                { step: '05', title: 'Fresh Packaging', desc: 'Sealed immediately and dispatched from Raxaul, Bihar across India & Nepal', icon: '📦' },
                            ].map((item) => (
                                <div key={item.step} className="relative text-center">
                                    <div className="relative z-10 mx-auto w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center text-4xl mb-4">
                                        {item.icon}
                                    </div>
                                    <div className="bg-white rounded-xl p-6 shadow-sm">
                                        <span className="text-[var(--color-accent)] font-bold">{item.step}</span>
                                        <h3 className="font-heading font-semibold text-lg my-2">{item.title}</h3>
                                        <p className="text-sm text-[var(--color-text-light)]">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* YMYL Quality Verification & Compliance */}
            <section className="py-16 bg-white border-y border-neutral-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <span className="text-[var(--color-accent)] font-medium uppercase tracking-wider text-sm">
                            Quality &amp; Transparency
                        </span>
                        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">
                            FSSAI Compliance &amp; Lab Verification
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="p-6 rounded-2xl bg-[var(--color-cream)] border border-neutral-200/80">
                            <div className="flex items-center gap-3 mb-3">
                                <ShieldCheck className="text-[var(--color-primary)]" size={24} />
                                <h3 className="font-heading text-xl font-bold">Regulatory &amp; Food Safety</h3>
                            </div>
                            <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                                Oryizon adheres to Food Safety and Standards Authority of India (FSSAI) packaging, hygiene, and labeling guidelines as well as ISO 22000 food-safety protocols. Every pouch carries batch number, harvest/packaging date, and registration details.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[var(--color-cream)] border border-neutral-200/80">
                            <div className="flex items-center gap-3 mb-3">
                                <FileCheck2 className="text-[var(--color-primary)]" size={24} />
                                <h3 className="font-heading text-xl font-bold">Third-Party Batch CoA</h3>
                            </div>
                            <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                                Each production lot undergoes independent laboratory screening for heavy metals, moisture content, and microbial safety before release. Need the Certificate of Analysis (CoA) for your batch? Email{' '}
                                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[var(--color-primary)] font-semibold underline">
                                    {SITE_CONFIG.email}
                                </a>{' '}
                                with your batch code.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="py-20 bg-[var(--color-primary)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                            Our Certifications &amp; Standards
                        </h2>
                        <p className="text-white/85 max-w-2xl mx-auto">
                            We hold ourselves to strict agricultural and food-safety standards on every batch.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {CERTIFICATIONS.map((cert) => (
                            <div key={cert.id} className="bg-white rounded-xl p-6 text-center min-w-[160px]">
                                <span className="text-4xl block mb-2">{cert.icon}</span>
                                <h3 className="font-semibold text-base">{cert.name}</h3>
                                <p className="text-xs text-[var(--color-text-light)] mt-1">{cert.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-[var(--color-cream)]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="font-heading text-4xl font-bold mb-4">
                        Ready to Start Your Wellness Journey?
                    </h2>
                    <p className="text-[var(--color-text-light)] text-lg mb-8">
                        Experience the power of pure, shade-dried organic Moringa today.
                    </p>
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors"
                    >
                        <span>Shop Now</span>
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
