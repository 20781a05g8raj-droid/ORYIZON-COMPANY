'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Marquee } from '@/components/ui/animations/Marquee';
import { TiltCard } from '@/components/ui/animations/TiltCard';
import { SplitTextReveal } from '@/components/ui/animations/SplitTextReveal';
import { useScrollReveal, useScrollRevealStagger } from '@/hooks/useScrollReveal';

export function BrandStorySection() {
    // GSAP scroll reveal for image side
    const imageRef = useScrollReveal<HTMLDivElement>({
        scale: 0.85,
        y: 50,
        duration: 0.9,
        ease: 'power2.out',
    });

    // GSAP scroll reveal for content side
    const contentRef = useScrollReveal<HTMLDivElement>({
        scale: 0.88,
        y: 50,
        duration: 0.9,
        delay: 0.15,
        ease: 'power2.out',
    });

    // GSAP stagger for journey steps
    const stepsRef = useScrollRevealStagger<HTMLDivElement>({
        scale: 0.88,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        start: 'top 85%',
    });

    return (
        <section className="pb-16 md:pb-24 bg-white overflow-hidden" suppressHydrationWarning>
            {/* Marquee Strip */}
            <div className="py-5 md:py-8 bg-[var(--color-cream)] mb-10 md:mb-20 border-y border-[var(--color-secondary)]/20">
                <Marquee speed={40}>
                    {["100% Organic", "•", "Lab Tested", "•", "Sustainably Sourced", "•", "Vegan", "•", "Non-GMO", "•", "Premium Quality", "•", "Ethically Grown", "•"].map((text, i) => (
                        <span key={i} className={`text-lg md:text-2xl font-light ${text === "•" ? "text-amber-400" : "text-emerald-900"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                            {text}
                        </span>
                    ))}
                </Marquee>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8" suppressHydrationWarning>
                <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center" suppressHydrationWarning>
                    {/* Image Side — GSAP scroll reveal */}
                    <div ref={imageRef} className="relative">
                        <TiltCard tiltStrength={6} scale={1.02} className="rounded-3xl">
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-primary)] shadow-3d" suppressHydrationWarning>
                                <Image 
                                    src="/from-our-farm-to-your-table.png" 
                                    alt="From Our Farm to Your Table — Oryizon Organic Moringa"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 hover:scale-105"
                                />

                                {/* Decorative Elements */}
                                <div className="absolute inset-0 bg-black/10 transition-opacity hover:opacity-0" />

                                {/* Overlay Text */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 md:p-8" suppressHydrationWarning>
                                    <p className="text-white font-heading text-lg md:text-2xl font-bold mb-1" suppressHydrationWarning>
                                        From Our Farm to Your Table
                                    </p>
                                    <p className="text-white/80 text-sm md:text-base" suppressHydrationWarning>
                                        Organic farms in South India
                                    </p>
                                </div>
                            </div>
                        </TiltCard>

                        {/* Floating Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 30, rotate: -5 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, type: 'spring', stiffness: 120 }}
                            whileHover={{ scale: 1.08, rotate: 3 }}
                            className="absolute -bottom-5 right-2 md:-right-10 chamkila-glass rounded-2xl p-4 md:p-6 max-w-[220px] md:max-w-xs z-10 hover:-translate-y-1"
                            suppressHydrationWarning
                        >
                            <div className="flex items-center gap-3 md:gap-4" suppressHydrationWarning>
                                <div className="w-11 h-11 md:w-14 md:h-14 bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-light)] rounded-full flex items-center justify-center text-lg md:text-2xl flex-shrink-0 shadow-lg shadow-gold/20">
                                    🌿
                                </div>
                                <div className="min-w-0">
                                    <p className="font-heading font-bold text-sm md:text-base truncate" suppressHydrationWarning>100% Organic</p>
                                    <p className="text-xs md:text-sm text-[var(--color-text-light)] line-clamp-2" suppressHydrationWarning>
                                        Pure, natural, and potent
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Content Side — GSAP scroll reveal */}
                    <div ref={contentRef} className="flex flex-col pt-6 lg:pt-0">
                        <span className="text-[var(--color-accent)] font-semibold uppercase tracking-widest text-xs md:text-sm">
                            Our Story
                        </span>

                        <h2 className="font-heading text-[1.7rem] leading-tight sm:text-4xl md:text-5xl font-bold mt-2 mb-5 md:mb-6 text-[var(--color-text)]" suppressHydrationWarning>
                            <SplitTextReveal mode="word" duration={0.6} stagger={0.08} yOffset={30} rotate>
                                Bringing Nature's Best To You
                            </SplitTextReveal>
                        </h2>

                        <div className="space-y-4 text-[var(--color-text-light)] text-[15px] md:text-lg leading-relaxed" suppressHydrationWarning>
                            <p>
                                Our journey began with a simple belief: everyone deserves access to
                                pure, powerful nutrition from nature. We partner directly with
                                certified organic farms in South India, where Moringa trees have
                                thrived for centuries.
                            </p>
                            <p>
                                Every batch of Oryizon Moringa is carefully harvested at peak nutrition,
                                gently dried to preserve potency, and tested by third-party labs.
                                From farm to table, we ensure the highest quality standards.
                            </p>
                        </div>

                        {/* Journey Steps — GSAP staggered scroll reveal */}
                        <div ref={stepsRef} className="grid grid-cols-2 gap-3 md:gap-6 mt-8 md:mt-10" suppressHydrationWarning>
                            {[
                                { step: '01', title: 'Harvest', desc: 'Hand-picked daily', gradient: 'from-emerald-500/10 to-emerald-500/5' },
                                { step: '02', title: 'Process', desc: 'Gently air-dried', gradient: 'from-amber-500/10 to-amber-500/5' },
                                { step: '03', title: 'Test', desc: 'Lab verified', gradient: 'from-violet-500/10 to-violet-500/5' },
                                { step: '04', title: 'Pack', desc: 'Eco-sealed', gradient: 'from-teal-500/10 to-teal-500/5' },
                            ].map((item) => (
                                <motion.div
                                    key={item.step}
                                    whileHover={{ y: -4, scale: 1.03 }}
                                    className={`flex gap-3 md:gap-4 p-4 md:p-0 rounded-2xl md:rounded-none bg-gradient-to-br ${item.gradient} md:bg-none border border-[var(--color-secondary)]/50 md:border-none cursor-default transition-all`}
                                    suppressHydrationWarning
                                >
                                    <span className="font-heading text-xl md:text-3xl font-bold text-[var(--color-accent)] opacity-60">
                                        {item.step}
                                    </span>
                                    <div>
                                        <p className="font-bold text-sm md:text-base text-[var(--color-text)] mb-0.5">{item.title}</p>
                                        <p className="text-xs md:text-sm text-[var(--color-text-light)]">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="mt-8 md:mt-10" suppressHydrationWarning>
                            <Link
                                href="/about"
                                className="w-full sm:w-auto rounded-2xl h-14 px-8 text-lg font-medium inline-flex items-center justify-center gap-2 bg-[var(--color-primary)]/90 backdrop-blur-md border border-white/20 text-white hover:bg-[var(--color-primary)] glow-cta shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:scale-[1.03] active:scale-[0.98]"
                            >
                                <span>Read Our Full Story</span>
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
