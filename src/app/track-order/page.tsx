import type { Metadata } from 'next';
import { TrackOrderClient } from '@/components/order/TrackOrderClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Track Your Oryizon Order',
    description:
        'Check the live shipping and delivery status of your Oryizon organic moringa order.',
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: `${SITE_URL}/track-order`,
    },
};

export default function TrackOrderPage() {
    return <TrackOrderClient />;
}
