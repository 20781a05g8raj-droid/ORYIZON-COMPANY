import type { Metadata } from 'next';
import Link from 'next/link';
import { Truck, RotateCcw, Package, Clock, MapPin, CreditCard } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { formatPrice } from '@/lib/utils';
import { getPublicShippingSettings } from '@/lib/data/public';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Shipping Policy & 7-Day Returns',
    description:
        'Free shipping on orders over ₹499 (₹50 standard shipping below ₹499). View India & Nepal delivery timelines and 7-day return terms.',
    alternates: {
        canonical: `${SITE_URL}/shipping-returns`,
    },
    openGraph: {
        title: 'Shipping Policy & 7-Day Returns | Oryizon',
        description:
            'Free shipping on orders over ₹499 (₹50 standard shipping below ₹499). View India & Nepal delivery timelines and 7-day return terms.',
        url: `${SITE_URL}/shipping-returns`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default async function ShippingReturnsPage() {
    const shippingSettings = await getPublicShippingSettings();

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
                name: 'Shipping & Returns',
                item: `${SITE_URL}/shipping-returns`,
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
                        Shipping &amp; Returns
                    </h1>
                    <p className="text-white/85 mt-2">
                        India, Bihar &amp; Nepal delivery timelines, shipping rates, and 7-day return policy
                    </p>
                </div>
            </section>

            {/* Quick Info */}
            <section className="py-12 bg-[var(--color-cream)]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            {
                                icon: <Truck size={28} />,
                                title: 'Free Shipping',
                                desc: `On orders over ${formatPrice(shippingSettings.freeShippingThreshold)}`,
                            },
                            {
                                icon: <Clock size={28} />,
                                title: 'Fast Delivery',
                                desc: `${shippingSettings.deliveryTime.standard}`,
                            },
                            {
                                icon: <RotateCcw size={28} />,
                                title: 'Easy Returns',
                                desc: '7-day return policy',
                            },
                            {
                                icon: <CreditCard size={28} />,
                                title: 'Secure Payment',
                                desc: 'UPI, Cards & Netbanking',
                            },
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-xs">
                                <div className="w-14 h-14 bg-[var(--color-secondary)] rounded-xl flex items-center justify-center mx-auto mb-4 text-[var(--color-primary)]">
                                    {item.icon}
                                </div>
                                <h2 className="font-semibold text-base mb-1">{item.title}</h2>
                                <p className="text-sm text-[var(--color-text-light)]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-12">
                        {/* Shipping */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <Package className="text-[var(--color-primary)]" size={28} />
                                <h2 className="font-heading text-2xl font-bold">Shipping Information</h2>
                            </div>

                            <div className="bg-[var(--color-cream)] rounded-xl p-6 mb-6">
                                <h3 className="font-semibold mb-4">Shipping Rates (India &amp; Nepal)</h3>
                                <table className="w-full">
                                    <thead>
                                        <tr className="text-left border-b">
                                            <th className="pb-2">Order Value</th>
                                            <th className="pb-2">Shipping Cost</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b">
                                            <td className="py-3">Under {formatPrice(shippingSettings.freeShippingThreshold)}</td>
                                            <td className="py-3">{formatPrice(shippingSettings.standardShipping)}</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3">{formatPrice(shippingSettings.freeShippingThreshold)} and above</td>
                                            <td className="py-3 text-green-700 font-semibold">FREE</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* Nepal & Bihar Express Delivery */}
                            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-6">
                                <h3 className="font-heading text-xl font-bold text-emerald-950 mb-3">
                                    Nepal &amp; Bihar Express Delivery
                                </h3>
                                <p className="text-sm text-emerald-900/90 leading-relaxed mb-3">
                                    Because Oryizon dispatches directly from <strong>Singhpur Haraiya, Raxaul, Bihar (845350)</strong> on the India–Nepal border, customers across Bihar and Nepal receive faster regional transit:
                                </p>
                                <ul className="list-disc pl-5 space-y-1.5 text-sm text-emerald-900/90">
                                    <li><strong>Raxaul, Motihari, Patna &amp; Bihar:</strong> 2–4 business days</li>
                                    <li><strong>Birgunj &amp; Border Corridor (Nepal):</strong> 2–4 business days</li>
                                    <li><strong>Kathmandu, Pokhara, Lalitpur &amp; Major Nepal Cities:</strong> 3–7 business days via cross-border courier</li>
                                    <li><strong>Payments &amp; Customs:</strong> Online checkout supports UPI, RuPay, Visa, Mastercard, and Netbanking via Razorpay. Personal-use supplement parcels include complete invoice &amp; FSSAI batch documentation; any local municipal levies if applicable are communicated clearly prior to dispatch. For Nepal WhatsApp order support, message <strong>{SITE_CONFIG.phone}</strong>.</li>
                                </ul>
                            </div>

                            <div className="space-y-4 text-[var(--color-text-light)]">
                                <h3 className="font-semibold text-[var(--color-text)]">Pan-India Delivery Times</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Bihar &amp; Eastern India: 2–4 business days</li>
                                    <li>Metro cities (Delhi NCR, Mumbai, Bangalore, Kolkata, Hyderabad): 3–5 business days</li>
                                    <li>Tier 2 &amp; Tier 3 cities: 5–7 business days</li>
                                    <li>Remote PIN codes &amp; Himalayan regions: 7–10 business days</li>
                                </ul>

                                <h3 className="font-semibold text-[var(--color-text)] pt-4">Order Processing</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Orders are processed within 1–2 business days</li>
                                    <li>You will receive a confirmation email with tracking details once dispatched</li>
                                    <li>Orders placed after 2:00 PM IST are processed the next business day</li>
                                    <li>Dispatches do not take place on Sundays or Indian public holidays</li>
                                </ul>

                                <h3 className="font-semibold text-[var(--color-text)] pt-4">Tracking Your Order</h3>
                                <p>
                                    Once your order ships, you can check its status anytime on our{' '}
                                    <Link href="/track-order" className="text-[var(--color-primary)] font-semibold underline">
                                        Track Order page
                                    </Link>{' '}
                                    or by contacting customer care.
                                </p>
                            </div>
                        </div>

                        {/* Returns */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <RotateCcw className="text-[var(--color-primary)]" size={28} />
                                <h2 className="font-heading text-2xl font-bold">Returns &amp; Refunds</h2>
                            </div>

                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                                <h3 className="font-semibold text-green-800 mb-2">7-Day Money Back Guarantee</h3>
                                <p className="text-green-700">
                                    We stand behind the quality of our products. If you&apos;re not satisfied,
                                    return unopened or defective packs within 7 days of delivery for a full refund.
                                </p>
                            </div>

                            <div className="space-y-4 text-[var(--color-text-light)]">
                                <h3 className="font-semibold text-[var(--color-text)]">Return Eligibility</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Products must be returned within 7 days of delivery</li>
                                    <li>Unused products in original, sealed packaging</li>
                                    <li>Damaged or defective products (report within 48 hours with unboxing photo)</li>
                                    <li>Wrong pack size delivered</li>
                                </ul>

                                <h3 className="font-semibold text-[var(--color-text)] pt-4">Non-Returnable Items</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Opened or partially consumed pouches (unless defective or damaged in transit)</li>
                                    <li>Products damaged due to improper storage or misuse</li>
                                    <li>Free samples or promotional items</li>
                                </ul>

                                <h3 className="font-semibold text-[var(--color-text)] pt-4">How to Return</h3>
                                <ol className="list-decimal pl-5 space-y-2">
                                    <li>Contact our customer support at {SITE_CONFIG.email} or WhatsApp {SITE_CONFIG.phone}</li>
                                    <li>Provide your order number and reason for return</li>
                                    <li>We will arrange pickup or provide return dispatch instructions to Raxaul, Bihar</li>
                                    <li>Pack the product securely in its original sealed pouch</li>
                                </ol>

                                <h3 className="font-semibold text-[var(--color-text)] pt-4">Refund Process</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Refunds are initiated within 5–7 business days of receiving and inspecting the return</li>
                                    <li>Refund is credited back to your original payment method</li>
                                    <li>Bank processing may take an additional 3–5 business days</li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="bg-[var(--color-cream)] rounded-xl p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <MapPin className="text-[var(--color-primary)]" size={24} />
                                <h3 className="font-heading text-xl font-semibold">Need Help?</h3>
                            </div>
                            <p className="text-[var(--color-text-light)] mb-4">
                                For any questions about India or Nepal shipping and returns, please reach out:
                            </p>
                            <ul className="space-y-2">
                                <li>Email: {SITE_CONFIG.email}</li>
                                <li>Phone: {SITE_CONFIG.phone}</li>
                                <li>WhatsApp: {SITE_CONFIG.phone}</li>
                                <li>Dispatch Address: {SITE_CONFIG.address}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
