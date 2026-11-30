'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { CERTIFICATIONS } from '@/lib/constants';
import type { ProductWithVariants } from '@/types/database';

interface ProductsClientProps {
    initialProducts: ProductWithVariants[];
}

export function ProductsClient({ initialProducts }: ProductsClientProps) {
    const router = useRouter();
    const [sortBy, setSortBy] = useState('featured');
    const [activeQuery, setActiveQuery] = useState('');
    const [searchInput, setSearchInput] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const q = (params.get('search') || params.get('q') || '').trim();
            if (q) {
                setActiveQuery(q);
                setSearchInput(q);
            }
        }
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = searchInput.trim();
        setActiveQuery(trimmed);
        if (trimmed) {
            router.replace(`/products?search=${encodeURIComponent(trimmed)}`);
        } else {
            router.replace('/products');
        }
    };

    const filteredProducts = activeQuery
        ? initialProducts.filter((p) => {
              const q = activeQuery.toLowerCase();
              return (
                  p.name.toLowerCase().includes(q) ||
                  (p.short_description || '').toLowerCase().includes(q) ||
                  (p.description || '').toLowerCase().includes(q) ||
                  p.category.toLowerCase().includes(q)
              );
          })
        : initialProducts;

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return Number(a.price) - Number(b.price);
            case 'price-high':
                return Number(b.price) - Number(a.price);
            case 'newest':
                return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
            case 'featured':
            default:
                return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
    });

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" suppressHydrationWarning>
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                        Organic Moringa Powder Packs
                    </h1>
                    <p className="text-white/85 text-lg max-w-2xl mx-auto">
                        100% pure, shade-dried &amp; lab-tested moringa leaf powder in 100g, 250g, and 500g value packs.
                    </p>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="bg-[var(--color-cream)] py-6 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
                    <div className="flex flex-wrap justify-center items-center gap-6" suppressHydrationWarning>
                        {CERTIFICATIONS.slice(0, 4).map((cert) => (
                            <div
                                key={cert.id}
                                className="flex items-center gap-2 text-[var(--color-text-light)]"
                            >
                                <span className="text-xl">{cert.icon}</span>
                                <span className="text-sm font-medium">{cert.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Search, Count & Sort */}
                    <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-10" suppressHydrationWarning>
                        <p className="text-[var(--color-text-light)]">
                            {activeQuery
                                ? `Showing ${sortedProducts.length} ${sortedProducts.length === 1 ? 'product' : 'products'} for "${activeQuery}"`
                                : `Showing ${sortedProducts.length} ${sortedProducts.length === 1 ? 'product' : 'products'}`}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <form onSubmit={handleSearchSubmit} className="relative">
                                <label htmlFor="product-search" className="sr-only">
                                    Search organic moringa products
                                </label>
                                <Search
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                                />
                                <input
                                    id="product-search"
                                    name="search"
                                    type="search"
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    placeholder="Search pack size (e.g. 250g)..."
                                    className="w-full sm:w-64 pl-9 pr-3 py-2 border border-[var(--color-secondary)] rounded-lg bg-white text-sm focus:outline-none focus:border-[var(--color-primary)]"
                                />
                            </form>

                            <label htmlFor="product-sort" className="sr-only">
                                Sort products
                            </label>
                            <select
                                id="product-sort"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 border border-[var(--color-secondary)] rounded-lg bg-white text-sm focus:outline-none focus:border-[var(--color-primary)]"
                            >
                                <option value="featured">Sort by: Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>
                    </div>

                    {sortedProducts.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            <p className="mb-4">No products matched your search.</p>
                            {activeQuery && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchInput('');
                                        setActiveQuery('');
                                        router.replace('/products');
                                    }}
                                    className="px-5 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-semibold"
                                >
                                    Reset Filter
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8" suppressHydrationWarning>
                            {sortedProducts.map((product, index) => (
                                <ProductCard key={product.id} product={product} priority={index === 0} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Benefits Banner */}
            <section className="bg-[var(--color-secondary)] py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: '🚚', title: 'Free Shipping', desc: 'On orders over ₹499' },
                            { icon: '↩️', title: 'Easy Returns', desc: '7-day guarantee' },
                            { icon: '🔒', title: 'Secure Payment', desc: 'UPI, Cards & Netbanking' },
                            { icon: '🇳🇵', title: 'India & Nepal', desc: 'Fast Bihar & Nepal dispatch' },
                        ].map((item, index) => (
                            <div key={index}>
                                <span className="text-3xl block mb-2">{item.icon}</span>
                                <h2 className="font-semibold text-base">{item.title}</h2>
                                <p className="text-sm text-[var(--color-text-light)]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
