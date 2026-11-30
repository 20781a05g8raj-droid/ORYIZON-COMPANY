'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import type { FAQ } from '@/types/database';

interface FaqClientProps {
    initialFaqs: FAQ[];
    initialCategories: string[];
}

export function FaqClient({ initialFaqs, initialCategories }: FaqClientProps) {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [openIndex, setOpenIndex] = useState<string | null>(
        initialFaqs[0]?.id ?? null
    );
    const [searchQuery, setSearchQuery] = useState('');

    const filteredFAQs = initialFaqs.filter((faq) => {
        const matchesCategory =
            activeCategory === 'all' || faq.category === activeCategory;
        const matchesSearch =
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const whatsappDigits = SITE_CONFIG.whatsapp.replace(/\D/g, '');

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" suppressHydrationWarning>
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-white/85 text-lg max-w-2xl mx-auto">
                        Everything you need to know about organic moringa dosage, safety, quality certifications, and shipping across India &amp; Nepal.
                    </p>
                </div>
            </section>

            {/* Search & Filter */}
            <section className="py-8 bg-[var(--color-cream)] sticky top-20 z-20 border-b">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
                    <div className="relative mb-6">
                        <label htmlFor="faq-search" className="sr-only">
                            Search frequently asked questions
                        </label>
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                            size={20}
                        />
                        <input
                            id="faq-search"
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for questions (e.g. dosage, Nepal, pregnancy, organic)..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-[var(--color-secondary)] bg-white focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setActiveCategory('all')}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                activeCategory === 'all'
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-white text-[var(--color-text-light)] hover:bg-[var(--color-secondary)]'
                            }`}
                        >
                            All
                        </button>
                        {initialCategories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    activeCategory === category
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-white text-[var(--color-text-light)] hover:bg-[var(--color-secondary)]'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ List — All Q&As stay in SSR DOM */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {filteredFAQs.length === 0 ? (
                        <div className="text-center py-12">
                            <span className="text-6xl block mb-4">🔍</span>
                            <h2 className="font-heading text-xl font-semibold mb-2">No results found</h2>
                            <p className="text-[var(--color-text-light)]">
                                Try adjusting your search or category filter.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4" suppressHydrationWarning>
                            {filteredFAQs.map((faq) => {
                                const isOpen = openIndex === faq.id;
                                return (
                                    <div
                                        key={faq.id}
                                        className="bg-[var(--color-cream)] rounded-xl overflow-hidden border border-[var(--color-secondary)]/60"
                                    >
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenIndex(isOpen ? null : faq.id)}
                                            className="w-full flex items-center justify-between p-5 text-left hover:bg-[var(--color-secondary)] transition-colors"
                                        >
                                            <div className="flex items-start gap-4 pr-4">
                                                <span className="text-[var(--color-accent)] font-bold mt-1">Q</span>
                                                <h2 className="font-heading font-semibold text-lg text-[var(--color-text)]">
                                                    {faq.question}
                                                </h2>
                                            </div>
                                            <span
                                                className={`flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm transition-transform duration-200 ${
                                                    isOpen ? 'rotate-180' : ''
                                                }`}
                                            >
                                                <ChevronDown size={20} className="text-[var(--color-primary)]" />
                                            </span>
                                        </button>

                                        <div className={isOpen ? 'block' : 'hidden'}>
                                            <div className="px-5 pb-5 pl-14">
                                                <div className="flex gap-4">
                                                    <span className="text-[var(--color-primary)] font-bold">A</span>
                                                    <p className="text-[var(--color-text-light)] leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Still Have Questions */}
            <section className="py-16 bg-[var(--color-cream)]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-5xl block mb-4">💬</span>
                    <h2 className="font-heading text-3xl font-bold mb-4">
                        Still Have Questions?
                    </h2>
                    <p className="text-[var(--color-text-light)] text-lg mb-8">
                        Can&apos;t find the answer you&apos;re looking for? Our India &amp; Nepal support team is here to help.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors"
                        >
                            <span>Contact Us</span>
                            <ArrowRight size={20} />
                        </Link>
                        <a
                            href={`https://wa.me/${whatsappDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg border-2 border-[var(--color-primary)]/50 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                        >
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
