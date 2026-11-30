'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Leaf, Shield, Sparkles } from 'lucide-react';
import { BeamBorder } from '@/components/ui/animations/BeamBorder';
import { FloatingElements } from '@/components/ui/animations/FloatingElements';
import { CERTIFICATIONS } from '@/lib/constants';

export function HeroSection() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, { stiffness: 50, damping: 30 });
    const smoothY = useSpring(mouseY, { stiffness: 50, damping: 30 });

    const orb1X = useTransform(smoothX, [-1, 1], [30, -30]);
    const orb1Y = useTransform(smoothY, [-1, 1], [20, -20]);
    const orb2X = useTransform(smoothX, [-1, 1], [-20, 20]);
    const orb2Y = useTransform(smoothY, [-1, 1], [-15, 15]);

    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!sectionRef.current) return;
            const { width, height, left, top } = sectionRef.current.getBoundingClientRect();
            mouseX.set(((e.clientX - left) / width - 0.5) * 2);
            mouseY.set(((e.clientY - top) / height - 0.5) * 2);
        };

        const section = sectionRef.current;
        section?.addEventListener('mousemove', handleMouseMove);
        return () => section?.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A3009] via-[#2D5016] to-[#4A7C23]"
            style={{ perspective: '1200px' }}
        >
            {/* Grid Pattern Background */}
            <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px',
                }}
            />

            <FloatingElements
                count={10}
                emojis={['🍃', '✨', '🌿', '💫', '🌱']}
                variant="dark"
            />

            <div
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 md:from-black/30 md:to-black/10"
                suppressHydrationWarning
            />

            <motion.div
                className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none"
                style={{ x: orb1X, y: orb1Y }}
                suppressHydrationWarning
            />
            <motion.div
                className="absolute bottom-1/3 right-1/4 w-48 h-48 md:w-80 md:h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"
                style={{ x: orb2X, y: orb2Y }}
                suppressHydrationWarning
            />

            {/* Content Container — Renders immediately at opacity: 1 for LCP & SSR */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-28 pb-16 md:py-28" suppressHydrationWarning>
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl text-white/95 text-[11px] md:text-sm font-semibold mb-6 md:mb-8 border border-white/15 shadow-2xl"
                            suppressHydrationWarning
                        >
                            <Sparkles size={16} className="text-[var(--color-accent)]" />
                            <span className="tracking-wide">Premium 100% Certified Organic Moringa</span>
                        </div>

                        {/* Clean Semantic H1 without split-char opacity-0 delay */}
                        <h1
                            className="text-[2.1rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                            Organic Moringa Powder
                            <span className="block mt-2 text-[var(--color-accent)] drop-shadow-lg text-[1.6rem] sm:text-4xl md:text-5xl">
                                Natural Superfood for Daily Health
                            </span>
                        </h1>

                        {/* Subheadline */}
                        <p
                            className="text-[15px] leading-relaxed sm:text-lg md:text-xl text-white/85 max-w-2xl mb-6 md:mb-8"
                            suppressHydrationWarning
                        >
                            Oryizon brings you shade-dried, lab-tested organic moringa leaf powder
                            to support natural energy, immunity, and daily nutrition — delivered
                            across India, Bihar &amp; Nepal.
                        </p>

                        {/* Commercial Proof Strip */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-semibold text-amber-200 mb-6">
                            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
                                From ₹199 (100g / 250g / 500g)
                            </span>
                            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
                                Free Shipping Over ₹499
                            </span>
                            <span className="px-3 py-1.5 rounded-full bg-black/25 border border-white/15">
                                FSSAI &amp; Lab Tested
                            </span>
                        </div>

                        {/* Key Nutritional Highlights with Comparative Baseline */}
                        <div className="mb-8 md:mb-10" suppressHydrationWarning>
                            <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-6">
                                {[
                                    { icon: <Leaf size={18} />, text: '7x Vitamin C*' },
                                    { icon: <Shield size={18} />, text: '4x Calcium*' },
                                    { icon: <Sparkles size={18} />, text: '25% Plant Protein*' },
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 text-white/95 text-sm md:text-base font-medium"
                                        suppressHydrationWarning
                                    >
                                        <span className="text-[var(--color-accent)]">{item.icon}</span>
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-white/60 mt-2">
                                *Per 100g dried moringa leaf vs. fresh oranges &amp; milk (USDA FoodData Central).
                            </p>
                        </div>

                        {/* Primary & Secondary CTAs — Pure <a> links (no nested <button>) */}
                        <div
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full max-w-md sm:max-w-none"
                            suppressHydrationWarning
                        >
                            <BeamBorder className="rounded-2xl p-[1px] w-full sm:w-auto">
                                <Link
                                    href="/products"
                                    className="w-full sm:w-64 h-14 md:h-16 px-8 text-lg md:text-xl font-bold rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] text-white shadow-2xl shadow-gold/20 glow-cta inline-flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <span>Shop Now</span>
                                    <ArrowRight size={22} />
                                </Link>
                            </BeamBorder>
                            <Link
                                href="/about"
                                className="w-full sm:w-64 h-14 md:h-16 px-8 text-lg md:text-xl font-semibold rounded-2xl border-2 border-white/25 text-white hover:bg-white/10 hover:border-white/40 backdrop-blur-sm inline-flex items-center justify-center transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>

                    {/* Above-the-fold Commercial Product Pack Card (LCP Image) */}
                    <div className="lg:col-span-5 flex justify-center">
                        <Link
                            href="/products/organic-moringa-powder-250g"
                            className="group relative w-full max-w-[340px] sm:max-w-[380px] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 shadow-2xl hover:bg-white/15 transition-all"
                        >
                            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                                <span>Best Seller • 250g Pack</span>
                                <span className="px-2.5 py-1 rounded-full bg-emerald-900/80 text-emerald-200 border border-emerald-400/30">
                                    Save 15%
                                </span>
                            </div>
                            <div className="relative aspect-[4/5] w-full rounded-2xl bg-gradient-to-b from-white/10 to-black/20 flex items-center justify-center overflow-hidden mb-4">
                                <Image
                                    src="/images/products/product-1.png"
                                    alt="Oryizon Organic Moringa Leaf Powder 250g Pack"
                                    width={466}
                                    height={700}
                                    priority
                                    fetchPriority="high"
                                    sizes="(max-width: 768px) 320px, 360px"
                                    className="w-auto h-[88%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="flex items-center justify-between text-white">
                                <div>
                                    <p className="font-heading font-bold text-lg">Organic Moringa Powder</p>
                                    <p className="text-xs text-white/75">100% Pure Shade-Dried Leaf</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-heading font-bold text-xl text-amber-300">₹339</p>
                                    <p className="text-xs text-white/60 line-through">₹399</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-12 md:mt-16 w-full" suppressHydrationWarning>
                    <div className="flex md:flex-wrap md:justify-center items-center gap-3 md:gap-8 overflow-x-auto scrollbar-hide pb-2 -mx-5 px-5 md:mx-0 md:px-0 scroll-snap-x">
                        {CERTIFICATIONS.slice(0, 4).map((cert) => (
                            <div
                                key={cert.id}
                                className="flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 transition-all hover:bg-white/15 hover:border-white/20 shadow-lg"
                                suppressHydrationWarning
                            >
                                <span className="text-xl md:text-2xl leading-none">{cert.icon}</span>
                                <span className="text-xs md:text-sm font-semibold text-white/95 whitespace-nowrap">{cert.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
