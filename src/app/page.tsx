import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { WhyChooseSection } from '@/components/home/WhyChooseSection';
import { BenefitsSection } from '@/components/home/BenefitsSection';
import { FeaturedProduct } from '@/components/home/FeaturedProduct';
import { HowToUseSection } from '@/components/home/HowToUseSection';
import { AEODirectAnswers } from '@/components/home/AEODirectAnswers';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { BrandStorySection } from '@/components/home/BrandStorySection';
import { FAQPreviewSection } from '@/components/home/FAQPreviewSection';
import { CTASection } from '@/components/home/CTASection';
import { StructuredData } from '@/components/seo/StructuredData';
import { SectionDividerWrapper } from '@/components/home/SectionDividerWrapper';
import { SITE_URL } from '@/lib/site';
import {
  getPublicFeaturedProducts,
  getPublicFeaturedTestimonials,
} from '@/lib/data/public';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: 'Organic Moringa Powder for Daily Health & Immunity | Oryizon',
  },
  description:
    'Shop shade-dried organic moringa powder rich in vitamins & antioxidants. Lab-tested, FSSAI certified, delivered across India & Nepal.',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: 'Organic Moringa Powder for Daily Health & Immunity | Oryizon',
    description:
      'Shop shade-dried organic moringa powder rich in vitamins & antioxidants. Lab-tested, FSSAI certified, delivered across India & Nepal.',
    url: `${SITE_URL}/`,
    siteName: 'Oryizon',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${SITE_URL}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: 'Oryizon 100% Pure Organic Moringa Powder',
      },
    ],
  },
};

export default async function Home() {
  const [featuredProducts, featuredTestimonials] = await Promise.all([
    getPublicFeaturedProducts(),
    getPublicFeaturedTestimonials(),
  ]);

  return (
    <>
      <StructuredData products={featuredProducts} />
      <HeroSection />
      <SectionDividerWrapper variant="glow" />
      <FeaturedProduct initialProducts={featuredProducts} />
      <SectionDividerWrapper variant="dots" />
      <WhyChooseSection />
      <SectionDividerWrapper />
      <BenefitsSection />
      <SectionDividerWrapper variant="glow" />
      <HowToUseSection />
      <SectionDividerWrapper />
      <AEODirectAnswers />
      <SectionDividerWrapper variant="dots" />
      <TestimonialsSection initialTestimonials={featuredTestimonials} />
      <BrandStorySection />
      <SectionDividerWrapper variant="glow" />
      <FAQPreviewSection />
      <CTASection />
    </>
  );
}
