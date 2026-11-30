import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SITE_URL } from '@/lib/site';
import { getPublicBlogPosts } from '@/lib/data/public';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Dr. Priya Sharma — Nutrition & Ayurvedic Researcher',
    description:
        'Meet Dr. Priya Sharma, Holistic Nutritionist and Editorial Reviewer at Oryizon covering organic moringa nutrition, dosage, and safety.',
    alternates: {
        canonical: `${SITE_URL}/authors/priya-sharma`,
    },
    openGraph: {
        title: 'Dr. Priya Sharma — Nutrition & Ayurvedic Researcher | Oryizon',
        description:
            'Meet Dr. Priya Sharma, Holistic Nutritionist and Editorial Reviewer at Oryizon.',
        url: `${SITE_URL}/authors/priya-sharma`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'profile',
    },
};

export default async function PriyaSharmaAuthorPage() {
    const posts = await getPublicBlogPosts();

    const profileJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/authors/priya-sharma#profile`,
        url: `${SITE_URL}/authors/priya-sharma`,
        mainEntity: {
            '@type': 'Person',
            '@id': `${SITE_URL}/authors/priya-sharma#person`,
            name: 'Dr. Priya Sharma',
            jobTitle: 'Holistic Nutritionist & Ayurvedic Researcher',
            description:
                'Holistic nutrition researcher specializing in plant-based micronutrients, Moringa oleifera leaf supplementation, and evidence-backed Ayurvedic wellness.',
            worksFor: {
                '@id': `${SITE_URL}/#organization`,
            },
            url: `${SITE_URL}/authors/priya-sharma`,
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
            {
                '@type': 'ListItem',
                position: 3,
                name: 'Dr. Priya Sharma',
                item: `${SITE_URL}/authors/priya-sharma`,
            },
        ],
    };

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[var(--color-cream)]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-neutral-200/80 mb-10">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white flex items-center justify-center font-heading text-3xl font-bold shrink-0">
                            PS
                        </div>
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-2">
                                Oryizon Editorial &amp; Nutrition Review
                            </span>
                            <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900">
                                Dr. Priya Sharma
                            </h1>
                            <p className="text-[var(--color-primary)] font-medium mt-1">
                                Holistic Nutritionist &amp; Ayurvedic Researcher
                            </p>
                        </div>
                    </div>

                    <p className="text-[var(--color-text-light)] leading-relaxed mb-6">
                        Dr. Priya Sharma leads nutrition education and ingredient verification review at Oryizon. Her work focuses on translating peer-reviewed phytochemical and micronutrient data on <em>Moringa oleifera</em> into practical, safe daily routines for Indian and Nepali households.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-100">
                        <div className="flex items-start gap-3">
                            <Award className="text-[var(--color-primary)] shrink-0 mt-0.5" size={20} />
                            <div>
                                <h2 className="font-semibold text-sm text-neutral-900">Focus Areas</h2>
                                <p className="text-xs text-neutral-600 mt-1">
                                    Ayurvedic nutrition, antioxidant bioavailability, and safe daily dosing
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <ShieldCheck className="text-[var(--color-primary)] shrink-0 mt-0.5" size={20} />
                            <div>
                                <h2 className="font-semibold text-sm text-neutral-900">Editorial Standards</h2>
                                <p className="text-xs text-neutral-600 mt-1">
                                    USDA FoodData Central baselines, NIH PubMed &amp; FSSAI alignment
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-0.5" size={20} />
                            <div>
                                <h2 className="font-semibold text-sm text-neutral-900">Medical Disclaimer</h2>
                                <p className="text-xs text-neutral-600 mt-1">
                                    Content is informational and never replaces personalized physician care
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Published Articles */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-200/80">
                    <div className="flex items-center gap-2 mb-6">
                        <BookOpen className="text-[var(--color-primary)]" size={22} />
                        <h2 className="font-heading text-2xl font-bold text-neutral-900">
                            Articles by Dr. Priya Sharma
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {posts.map((post) => (
                            <article
                                key={post.id}
                                className="p-5 rounded-xl bg-[var(--color-cream)] border border-neutral-200/60 hover:border-[var(--color-primary)]/40 transition-colors"
                            >
                                <div className="text-xs text-neutral-500 mb-1">
                                    {post.category} • {post.date} • {post.read_time}
                                </div>
                                <h3 className="font-heading text-xl font-bold text-neutral-900 mb-2">
                                    <Link href={`/blog/${post.slug}`} className="hover:text-[var(--color-primary)]">
                                        {post.title}
                                    </Link>
                                </h3>
                                <p className="text-sm text-[var(--color-text-light)] line-clamp-2">
                                    {post.excerpt}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
