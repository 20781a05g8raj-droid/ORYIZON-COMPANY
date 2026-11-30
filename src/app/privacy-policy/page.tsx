import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description:
        'Read how Oryizon collects, uses, and protects your personal information and order details.',
    alternates: {
        canonical: `${SITE_URL}/privacy-policy`,
    },
    openGraph: {
        title: 'Privacy Policy | Oryizon',
        description:
            'Read how Oryizon collects, uses, and protects your personal information and order details.',
        url: `${SITE_URL}/privacy-policy`,
        siteName: 'Oryizon',
        locale: 'en_IN',
        type: 'website',
    },
};

export default function PrivacyPolicyPage() {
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
                name: 'Privacy Policy',
                item: `${SITE_URL}/privacy-policy`,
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
                        Privacy Policy
                    </h1>
                    <p className="text-white/85 mt-2">Last updated: August 2026</p>
                </div>
            </section>

            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg">
                    <h2>1. Introduction</h2>
                    <p>
                        Welcome to {SITE_CONFIG.name}. We are committed to protecting your personal
                        information and your right to privacy in accordance with applicable Indian data protection laws. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                    </p>

                    <h2>2. Information We Collect</h2>
                    <h3>Personal Information</h3>
                    <p>We may collect personal information that you voluntarily provide to us, including:</p>
                    <ul>
                        <li>Name and contact information (email, phone number, delivery address)</li>
                        <li>Payment confirmation metadata (processed securely via Razorpay; we do not store full card numbers)</li>
                        <li>Account credentials</li>
                        <li>Order history and support inquiries</li>
                    </ul>

                    <h3>Automatically Collected Information</h3>
                    <p>When you visit our website, we may automatically collect:</p>
                    <ul>
                        <li>Device and browser information</li>
                        <li>IP address</li>
                        <li>Browsing behavior and page views</li>
                        <li>Essential session cookies and preferences</li>
                    </ul>

                    <h2>3. How We Use Your Information</h2>
                    <p>We use the information we collect to:</p>
                    <ul>
                        <li>Process, ship, and fulfill your orders across India &amp; Nepal</li>
                        <li>Communicate with you about your orders, tracking, and account</li>
                        <li>Send newsletter updates (only with your opt-in consent)</li>
                        <li>Improve our website and customer experience</li>
                        <li>Prevent fraud and ensure checkout security</li>
                        <li>Comply with legal and tax obligations</li>
                    </ul>

                    <h2>4. Information Sharing</h2>
                    <p>
                        We do not sell your personal information. We only share necessary details with:
                    </p>
                    <ul>
                        <li>Payment processors (Razorpay) to complete transactions securely</li>
                        <li>Shipping and courier partners to deliver your orders</li>
                        <li>Cloud infrastructure providers hosting our store</li>
                        <li>Legal authorities when required by applicable law</li>
                    </ul>

                    <h2>5. Cookies</h2>
                    <p>
                        We use essential cookies for cart persistence, authentication, and core site functionality. You can manage cookie preferences in your browser settings.
                    </p>

                    <h2>6. Data Security</h2>
                    <p>
                        We implement HTTPS encryption and access controls to safeguard your personal information. However, no method of electronic transmission over the internet is 100% immune to risk.
                    </p>

                    <h2>7. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access the personal information we hold about you</li>
                        <li>Request correction of inaccurate details</li>
                        <li>Request deletion of your account data</li>
                        <li>Opt out of marketing communications at any time</li>
                    </ul>

                    <h2>8. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please contact us at:</p>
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
