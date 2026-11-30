'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useScrollReveal, useCardFlyInStagger, useTextTranslateReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';


// SEO-targeted FAQ questions matching user's spec
const seoFaqs = [
    {
        id: 'faq-1',
        question: 'What are the benefits of moringa powder?',
        answer: 'Moringa powder helps support immunity, energy levels, digestion, and overall health due to its high nutrient content.',
    },
    {
        id: 'faq-2',
        question: 'When is the best time to take moringa powder?',
        answer: 'The best time to take moringa powder is in the morning on an empty stomach or with meals.',
    },
    {
        id: 'faq-3',
        question: 'Can moringa powder boost immunity?',
        answer: 'Yes, moringa powder contains antioxidants and nutrients that help support a healthy immune system.',
    },
    {
        id: 'faq-4',
        question: 'Is moringa good for weight management?',
        answer: 'Moringa powder may support metabolism and nutrition, which can help in healthy weight management.',
    },
];

export function FAQPreviewSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    // GSAP scroll reveal for header - Left Translate Reveal
    const headerRef = useTextTranslateReveal<HTMLDivElement>({
        direction: 'left',
        distance: 40,
        duration: 0.8,
    });

    // Parallax background layer
    const bgParallaxRef = useParallax<HTMLDivElement>({ speed: 0.75 });

    // GSAP stagger for FAQ items
    const faqListRef = useCardFlyInStagger<HTMLDivElement>({
        distance: 150,
        stagger: 0.1,
        duration: 0.8,
    });

    // GSAP scroll reveal for CTA
    const ctaRef = useScrollReveal<HTMLDivElement>({
        scale: 0.9,
        y: 25,
        duration: 0.7,
        ease: 'power2.out',
    });

    return (
        <section className="py-16 md:py-24 relative overflow-hidden bg-white" suppressHydrationWarning>
            {/* Parallax Background Layer */}
            <div ref={bgParallaxRef} className="absolute left-0 w-full h-[150%] -top-[25%] z-0 pointer-events-none bg-[var(--color-secondary)]/50"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>

                {/* Section Header — GSAP scroll reveal */}
                <div
                    ref={headerRef}
                    className="text-center mb-10 md:mb-16"
                    suppressHydrationWarning
                >
                    <span className="text-[var(--color-accent)] font-semibold uppercase tracking-widest text-xs md:text-sm">
                        Got Questions?
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4 text-[var(--color-text)] leading-tight">
                        Frequently Asked{' '}
                        <span className="text-[var(--color-primary)]">Questions</span>
                    </h2>
                    <p className="text-[var(--color-text-light)] max-w-2xl mx-auto text-base md:text-lg">
                        Find answers to the most common questions about Moringa and our products.
                    </p>
                </div>

                {/* FAQ Accordion — All answers rendered in SSR DOM */}
                <div ref={faqListRef} className="space-y-4" suppressHydrationWarning>
                    {seoFaqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={faq.id}
                                className="chamkila-glass bg-white/80 rounded-2xl hover:-translate-y-1"
                                suppressHydrationWarning
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-[var(--color-cream)] transition-all group"
                                >
                                    <h3 className="font-heading font-bold text-base md:text-lg pr-4 text-[var(--color-text)]">
                                        {faq.question}
                                    </h3>
                                    <span
                                        className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[var(--color-primary)] text-white rotate-180' : 'bg-[var(--color-secondary)] text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white'}`}
                                    >
                                        <ChevronDown size={isOpen ? 18 : 20} />
                                    </span>
                                </button>

                                <div
                                    className={`transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}
                                    suppressHydrationWarning
                                >
                                    <div className="px-5 md:px-6 pb-6 text-[var(--color-text-light)] text-sm md:text-base leading-relaxed" suppressHydrationWarning>
                                        <div className="border-t border-[var(--color-secondary)]/50 pt-4">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTAs — GSAP scroll reveal */}
                <div
                    ref={ctaRef}
                    className="text-center mt-10 md:mt-12 space-y-4"
                    suppressHydrationWarning
                >
                    <Link
                        href="/faq"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-medium rounded-lg px-8 py-4 text-lg border-2 border-[var(--color-primary)]/50 backdrop-blur-sm text-[var(--color-primary)] bg-white/10 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-all"
                    >
                        <span>View All FAQs</span>
                        <ArrowRight size={20} />
                    </Link>

                    {/* Internal Link for SEO */}
                    <p className="text-[var(--color-text-light)] text-sm md:text-base mt-6">
                        Learn more about moringa benefits in our{' '}
                        <Link href="/blog" className="text-[var(--color-primary)] font-semibold hover:underline transition-colors">
                            health blog
                        </Link>.
                    </p>
                </div>
            </div>
        </section>
    );
}
