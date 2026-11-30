import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Terms & Conditions',
    description:
        "Review Oryizon's terms of service, order policies, pricing rules, and governing law.",
    alternates: {
        canonical: `${SITE_URL}/terms`,
    },
    openGraph: {
        title: 'Terms & Conditions | Oryizon',
        description:
            "Review Oryizon's terms of service, order policies, pricing rules, and governing law.",
        url: `${SITE_URL}/terms`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default function TermsPage() {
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
                name: 'Terms & Conditions',
                item: `${SITE_URL}/terms`,
            },
        ],
    };

    return (
        <div className="min-h-screen pt-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-heading text-4xl font-bold text-white">
                        Terms &amp; Conditions
                    </h1>
                    <p className="text-white/85 mt-2">Last updated: August 2026</p>
                </div>
            </section>

            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg">
                    <h2>1. Agreement to Terms</h2>
                    <p>
                        By accessing or using the {SITE_CONFIG.name} website ({SITE_URL}), you agree to be bound by
                        these Terms and Conditions. If you do not agree to these terms, please do not
                        use our website or services.
                    </p>

                    <h2>2. Use of Our Website</h2>
                    <p>You agree to use our website only for lawful purposes and in a way that does not:</p>
                    <ul>
                        <li>Infringe the rights of others</li>
                        <li>Restrict or inhibit anyone else&apos;s use of the website</li>
                        <li>Violate any applicable laws or regulations</li>
                        <li>Transmit harmful or malicious content</li>
                    </ul>

                    <h2>3. Products and Pricing</h2>
                    <ul>
                        <li>All prices are listed in Indian Rupees (₹) and include applicable taxes</li>
                        <li>We reserve the right to modify prices without prior notice</li>
                        <li>Product images are for illustration purposes and natural leaf color may vary slightly by harvest batch</li>
                        <li>We strive for complete accuracy across product pages and packaging labels</li>
                    </ul>

                    <h2>4. Orders and Payment</h2>
                    <ul>
                        <li>By placing an order, you make an offer to purchase products</li>
                        <li>We reserve the right to accept or cancel orders in case of stock unavailability or pricing errors</li>
                        <li>Online payments are processed securely via Razorpay (UPI, cards, and net banking)</li>
                    </ul>

                    <h2>5. Shipping and Delivery</h2>
                    <p>
                        Please refer to our <Link href="/shipping-returns">Shipping &amp; Returns</Link> page for
                        detailed information about India, Bihar, and Nepal delivery times, shipping costs, and our return policy.
                    </p>

                    <h2>6. Returns and Refunds</h2>
                    <ul>
                        <li>Eligible unopened or defective products can be returned within 7 days of delivery</li>
                        <li>Items must be unused and in original sealed packaging (unless damaged in transit)</li>
                        <li>Refunds are processed within 5–7 business days of return inspection</li>
                    </ul>

                    <h2>7. Intellectual Property</h2>
                    <p>
                        All content on this website, including text, graphics, logos, images, and software,
                        is the property of {SITE_CONFIG.name} and is protected by applicable intellectual property laws.
                    </p>

                    <h2>8. Health &amp; Supplement Notice</h2>
                    <p>
                        Our products are plant-based food and health supplements intended to support general nutrition and wellness. They are not medicines and are not intended to diagnose, treat, cure, or prevent any disease. Please see our <Link href="/disclaimer">Health &amp; Supplement Disclaimer</Link>.
                    </p>

                    <h2>9. Limitation of Liability</h2>
                    <p>
                        {SITE_CONFIG.name} shall not be liable for any indirect, incidental, special, or
                        consequential damages arising from misuse of our products or services, to the maximum extent permitted by law.
                    </p>

                    <h2>10. Governing Law &amp; Jurisdiction</h2>
                    <p>
                        These Terms shall be governed by and construed in accordance with the laws of India.
                        Any disputes shall be subject to the exclusive jurisdiction of competent courts in East Champaran (Motihari), Bihar, India.
                    </p>

                    <h2>11. Changes to Terms</h2>
                    <p>
                        We may update these Terms at any time. Continued use of the website after updates
                        constitutes acceptance of the revised Terms.
                    </p>

                    <h2>12. Contact Information</h2>
                    <p>For questions about these Terms, contact us at:</p>
                    <ul>
                        <li>Email: {SITE_CONFIG.email}</li>
                        <li>Phone: {SITE_CONFIG.phone}</li>
                        <li>Address: {SITE_CONFIG.address}</li>
                    </ul>
                </div>
            </section>
        </div>
    );
}
