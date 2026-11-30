'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { BlogPost } from '@/types/database';

interface BlogListClientProps {
    initialPosts: BlogPost[];
    initialCategories: string[];
}

export function BlogListClient({ initialPosts, initialCategories }: BlogListClientProps) {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredPosts =
        selectedCategory === 'All'
            ? initialPosts
            : initialPosts.filter((post) => post.category === selectedCategory);

    const featuredPost = filteredPosts[0];
    const recentPosts = filteredPosts.slice(1);

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" suppressHydrationWarning>
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                        Health &amp; Wellness Blog
                    </h1>
                    <p className="text-white/85 text-lg max-w-2xl mx-auto">
                        Evidence-backed insights on organic moringa powder, daily nutrition, and natural wellness.
                    </p>
                </div>
            </section>

            {/* Categories */}
            <section className="py-6 bg-white border-b sticky top-20 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
                    <div className="flex flex-wrap gap-2 justify-center" suppressHydrationWarning>
                        {initialCategories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-[var(--color-secondary)] text-[var(--color-text-light)] hover:bg-[var(--color-primary)] hover:text-white'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Area */}
            {filteredPosts.length === 0 ? (
                <div className="py-20 text-center text-gray-500">
                    No articles found in this category.
                </div>
            ) : (
                <>
                    {/* Featured Post */}
                    {featuredPost && (
                        <section className="py-12 bg-[var(--color-cream)]">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <article className="grid lg:grid-cols-2 gap-8 items-center bg-white rounded-2xl overflow-hidden shadow-sm">
                                    <div className="aspect-video lg:aspect-auto lg:h-full min-h-[260px] relative bg-gray-100">
                                        {featuredPost.image ? (
                                            <Image
                                                src={featuredPost.image}
                                                alt={featuredPost.title}
                                                fill
                                                priority
                                                className="object-cover"
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-primary)] flex items-center justify-center">
                                                <span className="text-9xl">{featuredPost.icon || '📚'}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-8">
                                        <span className="inline-block px-3 py-1 bg-[var(--color-accent)] text-white text-sm rounded-full mb-4">
                                            Featured
                                        </span>
                                        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
                                            <Link href={`/blog/${featuredPost.slug}`} className="hover:text-[var(--color-primary)]">
                                                {featuredPost.title}
                                            </Link>
                                        </h2>
                                        <p className="text-[var(--color-text-light)] mb-6 line-clamp-3">
                                            {featuredPost.excerpt}
                                        </p>
                                        <div className="flex items-center gap-4 text-sm text-[var(--color-text-muted)] mb-6">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={16} />
                                                {featuredPost.date}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock size={16} />
                                                {featuredPost.read_time}
                                            </span>
                                        </div>
                                        <Link
                                            href={`/blog/${featuredPost.slug}`}
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
                                        >
                                            <span>Read Article</span>
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </article>
                            </div>
                        </section>
                    )}

                    {/* Recent Posts */}
                    {recentPosts.length > 0 && (
                        <section className="py-16 bg-white">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <h2 className="font-heading text-3xl font-bold mb-10">Latest Articles</h2>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" suppressHydrationWarning>
                                    {recentPosts.map((post) => (
                                        <article
                                            key={post.id}
                                            className="bg-[var(--color-cream)] rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                                        >
                                            <div className="aspect-video relative bg-gray-100">
                                                {post.image ? (
                                                    <Image
                                                        src={post.image}
                                                        alt={post.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                ) : (
                                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-primary)] flex items-center justify-center">
                                                        <span className="text-6xl">{post.icon || '📄'}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="p-6">
                                                <span className="inline-block px-2 py-1 bg-[var(--color-secondary)] text-[var(--color-text-light)] text-xs rounded mb-3">
                                                    {post.category}
                                                </span>
                                                <h3 className="font-heading text-xl font-semibold mb-3 line-clamp-2">
                                                    <Link href={`/blog/${post.slug}`} className="hover:text-[var(--color-primary)]">
                                                        {post.title}
                                                    </Link>
                                                </h3>
                                                <p className="text-[var(--color-text-light)] text-sm mb-4 line-clamp-2">
                                                    {post.excerpt}
                                                </p>
                                                <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)]">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={14} />
                                                        {post.date}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={14} />
                                                        {post.read_time}
                                                    </span>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </>
            )}

            {/* Newsletter CTA */}
            <section className="py-16 bg-[var(--color-primary)]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="font-heading text-3xl font-bold text-white mb-4">
                        Stay Updated
                    </h2>
                    <p className="text-white/85 mb-8">
                        Subscribe to our newsletter for the latest moringa health tips and exclusive offers.
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <label htmlFor="blog-newsletter-email" className="sr-only">
                            Email address
                        </label>
                        <input
                            id="blog-newsletter-email"
                            name="email"
                            type="email"
                            required
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                        />
                        <Button type="submit" variant="accent">
                            Subscribe
                        </Button>
                    </form>
                </div>
            </section>
        </div>
    );
}
