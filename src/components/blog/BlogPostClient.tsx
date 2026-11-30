'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowLeft, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import { getBlogPostBySlug, getBlogPostsByCategory } from '@/lib/api/blog';
import { getBlogBySlug as getLocalBlogBySlug } from '@/data/blog';
import type { BlogPost } from '@/types/database';
import { SITE_URL } from '@/lib/site';

interface BlogPostClientProps {
    initialSlug?: string;
    initialPost?: BlogPost;
    initialRelatedPosts?: BlogPost[];
}

export function BlogPostClient({
    initialSlug,
    initialPost,
    initialRelatedPosts = [],
}: BlogPostClientProps) {
    const params = useParams();
    const slug = initialSlug || (params?.slug as string) || '';

    const [post, setPost] = useState<BlogPost | null>(initialPost || null);
    const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>(initialRelatedPosts);
    const [loading, setLoading] = useState(!initialPost);

    useEffect(() => {
        if (initialPost) return;

        const fetchData = async () => {
            if (!slug) return;
            try {
                let fetchedPost = await getBlogPostBySlug(slug);
                if (!fetchedPost) {
                    fetchedPost = (getLocalBlogBySlug(slug) as any) || null;
                }
                setPost(fetchedPost);

                if (fetchedPost) {
                    const related = await getBlogPostsByCategory(fetchedPost.category);
                    setRelatedPosts(related.filter((p) => p.id !== fetchedPost?.id).slice(0, 3));
                }
            } catch (error) {
                console.error('Failed to fetch blog post:', error);
                const localFallback = (getLocalBlogBySlug(slug) as any) || null;
                setPost(localFallback);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [slug, initialPost]);

    if (loading) {
        return (
            <div className="min-h-screen pt-32 flex items-center justify-center">
                <p className="text-neutral-600">Loading article...</p>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen pt-32 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-heading text-3xl font-bold mb-4">Article Not Found</h1>
                    <Link
                        href="/blog"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
                    >
                        View All Articles
                    </Link>
                </div>
            </div>
        );
    }

    const shareUrl = `${SITE_URL}/blog/${slug}`;
    const displayTags = (post.tags || []).filter(
        (tag) =>
            !tag.toLowerCase().includes('buy organic moringa') &&
            !tag.toLowerCase().includes('powder price') &&
            !tag.toLowerCase().includes('in nepal') &&
            !tag.toLowerCase().includes('in bihar') &&
            !tag.toLowerCase().includes('250g') &&
            !tag.toLowerCase().includes('500g')
    );

    return (
        <div className="min-h-screen pt-24" suppressHydrationWarning>
            {/* Hero */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6">
                        <ArrowLeft size={18} />
                        Back to Blog
                    </Link>

                    <div>
                        <span className="inline-block px-3 py-1 bg-[var(--color-accent)] text-white text-sm rounded-full mb-4 font-semibold">
                            {post.category}
                        </span>
                        <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 text-white/85">
                            <span className="flex items-center gap-2">
                                <Calendar size={18} />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock size={18} />
                                {post.read_time}
                            </span>
                            <span>
                                By{' '}
                                <Link
                                    href="/authors/priya-sharma"
                                    className="underline hover:text-amber-300 font-medium"
                                >
                                    {post.author}
                                </Link>
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Hero Image */}
            <section className="relative -mt-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative aspect-video bg-[var(--color-cream)] rounded-2xl overflow-hidden flex items-center justify-center shadow-lg border border-neutral-100">
                        {post.image ? (
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                priority
                                sizes="(max-width: 896px) 100vw, 896px"
                                className="object-cover"
                            />
                        ) : (
                            <span className="text-9xl">{post.icon || '🌿'}</span>
                        )}
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* Sidebar - Share */}
                        <div className="lg:col-span-1 lg:sticky lg:top-28 lg:self-start">
                            <div className="flex lg:flex-col gap-3">
                                <a
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Share on Facebook"
                                    className="w-10 h-10 rounded-full bg-[var(--color-secondary)] flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                                >
                                    <Facebook size={18} />
                                </a>
                                <a
                                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Share on Twitter"
                                    className="w-10 h-10 rounded-full bg-[var(--color-secondary)] flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors"
                                >
                                    <Twitter size={18} />
                                </a>
                                <a
                                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(post.title)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Share on LinkedIn"
                                    className="w-10 h-10 rounded-full bg-[var(--color-secondary)] flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors"
                                >
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Main Content */}
                        <article className="lg:col-span-11 prose prose-lg max-w-none">
                            <p className="text-xl text-[var(--color-text-light)] mb-8 leading-relaxed font-medium">
                                {post.excerpt}
                            </p>

                            {post.content ? (
                                <div
                                    className="text-[var(--color-text)] blog-content leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                />
                            ) : null}

                            {/* YMYL Editorial & Nutrition Reference Note */}
                            <div className="mt-10 p-5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-sm text-neutral-700">
                                <p className="font-semibold text-emerald-950 mb-1">
                                    Editorial Review &amp; Nutritional References
                                </p>
                                <p className="mb-0 leading-relaxed">
                                    Reviewed by{' '}
                                    <Link href="/authors/priya-sharma" className="text-emerald-800 font-semibold underline">
                                        {post.author}
                                    </Link>
                                    . Comparative nutrient figures (such as vitamin C, potassium, calcium, and iron per 100g dried leaf vs. fresh fruits/milk) reference USDA FoodData Central and peer-reviewed studies in <em>Food Science and Human Wellness</em>. This guide is educational and not medical advice.
                                </p>
                            </div>

                            {/* Tags */}
                            {displayTags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t">
                                    {displayTags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 bg-emerald-50 text-emerald-900 border border-emerald-100 text-sm rounded-full font-medium"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </article>
                    </div>
                </div>
            </section>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
                <section className="py-16 bg-[var(--color-cream)]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="font-heading text-3xl font-bold mb-10">Related Articles</h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost) => (
                                <article
                                    key={relatedPost.id}
                                    className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="aspect-video relative bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-primary)] flex items-center justify-center">
                                        {relatedPost.image ? (
                                            <Image
                                                src={relatedPost.image}
                                                alt={relatedPost.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <span className="text-6xl">{relatedPost.icon || '📄'}</span>
                                        )}
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-heading text-lg font-semibold mb-3 line-clamp-2">
                                            <Link href={`/blog/${relatedPost.slug}`} className="hover:text-[var(--color-primary)]">
                                                {relatedPost.title}
                                            </Link>
                                        </h3>
                                        <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                                            <Clock size={14} />
                                            {relatedPost.read_time}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="font-heading text-3xl font-bold mb-4 text-neutral-900">
                        Ready to Experience Pure Organic Moringa?
                    </h2>
                    <p className="text-neutral-600 mb-8 max-w-xl mx-auto leading-relaxed">
                        Order 100% pure organic moringa leaf powder directly to your doorstep with fast shipping across India, Bihar &amp; Nepal.
                    </p>
                    <Link
                        href="/products/organic-moringa-powder-250g"
                        className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:bg-[var(--color-primary-dark)] transition-colors"
                    >
                        <span>Buy 250g Organic Moringa Powder</span>
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
