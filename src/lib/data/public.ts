import { createPublicServerClient } from '@/lib/supabase-server';
import { products as localProducts } from '@/data/products';
import { blogPosts as localBlogPosts } from '@/data/blog';
import { faqs as localFaqs } from '@/data/faqs';
import { testimonials as localTestimonials } from '@/data/testimonials';
import type {
  ProductWithVariants,
  BlogPost,
  FAQ,
  Testimonial,
} from '@/types/database';
import type { ProductReview } from '@/lib/api/reviews';
import type { ShippingSettings } from '@/lib/api/settings';

const DISCONTINUED_SLUGS = new Set([
  'moringa-capsules',
  'moringa-herbal-tea',
]);

function normalizeProductImages(images?: string[] | null, slug?: string): string[] {
  if (images && images.length > 0) {
    return images.map((img) => {
      const sanitized = img.replace(/ /g, '-');
      if (sanitized.startsWith('http') || sanitized.startsWith('/')) return sanitized;
      return `/images/products/${sanitized}`;
    });
  }
  const localMatch = slug
    ? localProducts.find((p) => p.slug === slug && !DISCONTINUED_SLUGS.has(p.slug))
    : undefined;
  if (localMatch?.images?.length) {
    return localMatch.images;
  }
  return ['/images/products/product-1.png'];
}

function mapLocalProductsFallback(): ProductWithVariants[] {
  return localProducts
    .filter((p) => !DISCONTINUED_SLUGS.has(p.slug))
    .map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      short_description: p.shortDescription,
      price: p.price,
      original_price: p.originalPrice ?? null,
      category: p.category,
      in_stock: p.inStock,
      featured: p.featured,
      images: p.images,
      benefits: p.benefits,
      ingredients: p.ingredients,
      how_to_use: null,
      certifications: p.certifications,
      rating: p.rating,
      review_count: p.reviewCount,
      created_at: '2026-02-01T00:00:00.000Z',
      updated_at: '2026-02-10T00:00:00.000Z',
      seo_title: null,
      meta_description: null,
      keywords: null,
      image_alt_texts: null,
      product_variants: [],
    }));
}

export async function getPublicReviewStats(): Promise<
  Record<string, { rating: number; count: number }>
> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = (await supabase
      .from('product_reviews')
      .select('product_id, rating')) as {
      data: { product_id: string; rating: number }[] | null;
      error: unknown;
    };

    if (error || !data) return {};

    const stats: Record<string, { total: number; count: number }> = {};
    for (const item of data) {
      if (!stats[item.product_id]) {
        stats[item.product_id] = { total: 0, count: 0 };
      }
      stats[item.product_id].total += item.rating;
      stats[item.product_id].count += 1;
    }

    const result: Record<string, { rating: number; count: number }> = {};
    for (const [productId, stat] of Object.entries(stats)) {
      result[productId] = {
        rating: Number((stat.total / stat.count).toFixed(1)),
        count: stat.count,
      };
    }
    return result;
  } catch {
    return {};
  }
}

export async function getPublicProducts(): Promise<ProductWithVariants[]> {
  try {
    const supabase = createPublicServerClient();
    const [{ data, error }, reviewStats] = await Promise.all([
      supabase
        .from('products')
        .select('*, product_variants(*)')
        .order('created_at', { ascending: false }),
      getPublicReviewStats(),
    ]);

    if (error || !data || data.length === 0) {
      return mapLocalProductsFallback();
    }

    return (data as ProductWithVariants[])
      .filter((p) => !DISCONTINUED_SLUGS.has(p.slug))
      .map((p) => {
        const realStat = reviewStats[p.id];
        return {
          ...p,
          rating: realStat ? realStat.rating : (p.rating || 0),
          review_count: realStat ? realStat.count : (p.review_count || 0),
          images: normalizeProductImages(p.images, p.slug),
        };
      });
  } catch {
    return mapLocalProductsFallback();
  }
}

export async function getPublicFeaturedProducts(): Promise<ProductWithVariants[]> {
  const all = await getPublicProducts();
  const specific = all.filter(
    (p) =>
      p.slug.includes('organic-moringa-powder') &&
      (p.slug.endsWith('100g') || p.slug.endsWith('250g') || p.slug.endsWith('500g'))
  );
  if (specific.length > 0) {
    return specific.sort((a, b) => Number(a.price) - Number(b.price));
  }
  const featured = all.filter((p) => p.featured);
  return (featured.length > 0 ? featured : all).slice(0, 3);
}

export async function getPublicProductBySlug(
  slug: string
): Promise<ProductWithVariants | null> {
  if (DISCONTINUED_SLUGS.has(slug)) {
    return null;
  }

  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, product_variants(*)')
      .eq('slug', slug)
      .single();

    if (!error && data) {
      const product = data as ProductWithVariants;
      const reviews = await getPublicProductReviews(product.id);
      const reviewCount = reviews.length;
      const avgRating =
        reviewCount > 0
          ? Number(
              (
                reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
              ).toFixed(1)
            )
          : 0;

      return {
        ...product,
        rating: avgRating,
        review_count: reviewCount,
        images: normalizeProductImages(product.images, product.slug),
      };
    }
  } catch {
    // fallback below for active SKUs
  }

  return mapLocalProductsFallback().find((p) => p.slug === slug) || null;
}

export async function getPublicProductReviews(
  productId: string
): Promise<ProductReview[]> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('product_reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as ProductReview[];
  } catch {
    return [];
  }
}

function mapLocalBlogFallback(): BlogPost[] {
  return localBlogPosts.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    content: p.content,
    image: p.image ?? null,
    icon: p.icon || '🌿',
    author: p.author,
    category: p.category,
    tags: p.tags,
    featured: p.featured ?? false,
    published: true,
    date: p.date,
    read_time: p.readTime,
    created_at: '2026-02-10T00:00:00.000Z',
    updated_at: '2026-08-21T00:00:00.000Z',
  }));
}

export async function getPublicBlogPosts(): Promise<BlogPost[]> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('date', { ascending: false });

    if (error || !data || data.length === 0) {
      return mapLocalBlogFallback();
    }
    return data as BlogPost[];
  } catch {
    return mapLocalBlogFallback();
  }
}

export async function getPublicBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();

    if (!error && data) {
      return data as BlogPost;
    }
  } catch {
    // fallback below
  }

  const localMatch = localBlogPosts.find((p) => p.slug === slug);
  if (!localMatch) return null;
  return {
    id: localMatch.id,
    title: localMatch.title,
    slug: localMatch.slug,
    excerpt: localMatch.excerpt,
    content: localMatch.content,
    image: localMatch.image ?? null,
    icon: localMatch.icon || '🌿',
    author: localMatch.author,
    category: localMatch.category,
    tags: localMatch.tags,
    featured: localMatch.featured ?? false,
    published: true,
    date: localMatch.date,
    read_time: localMatch.readTime,
    created_at: '2026-02-10T00:00:00.000Z',
    updated_at: '2026-08-21T00:00:00.000Z',
  };
}

export async function getPublicFAQs(): Promise<FAQ[]> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data as FAQ[];
    }
  } catch {
    // fallback below
  }

  return localFaqs.map((f, idx) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
    category: f.category,
    sort_order: idx + 1,
    active: true,
    created_at: '2026-02-01T00:00:00.000Z',
    updated_at: '2026-02-10T00:00:00.000Z',
  }));
}

export async function getPublicFeaturedTestimonials(): Promise<Testimonial[]> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return (data as Testimonial[]).map((t) => ({
        ...t,
        comment: t.comment.replace(/Moringa Pure/gi, 'Oryizon'),
      }));
    }
  } catch {
    // fallback below
  }

  return localTestimonials.map((t) => ({
    id: t.id,
    name: t.name,
    location: t.location,
    rating: t.rating,
    comment: t.content.replace(/Moringa Pure/gi, 'Oryizon'),
    product_used: t.productUsed,
    image: null,
    verified: true,
    featured: true,
    created_at: '2026-02-01T00:00:00.000Z',
    updated_at: '2026-02-10T00:00:00.000Z',
  }));
}

const DEFAULT_SHIPPING: ShippingSettings = {
  freeShippingThreshold: 499,
  standardShipping: 50,
  expressShipping: 100,
  deliveryTime: {
    standard: '5-7 business days',
    express: '2-3 business days',
  },
};

export async function getPublicShippingSettings(): Promise<ShippingSettings> {
  try {
    const supabase = createPublicServerClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'shipping')
      .single();

    if (error || !data) return DEFAULT_SHIPPING;
    const settings = (data as { value: Partial<ShippingSettings> | null }).value;
    if (!settings) return DEFAULT_SHIPPING;

    return {
      freeShippingThreshold:
        settings.freeShippingThreshold ?? DEFAULT_SHIPPING.freeShippingThreshold,
      standardShipping:
        settings.standardShipping ?? DEFAULT_SHIPPING.standardShipping,
      expressShipping:
        settings.expressShipping ?? DEFAULT_SHIPPING.expressShipping,
      deliveryTime: {
        standard:
          settings.deliveryTime?.standard ??
          DEFAULT_SHIPPING.deliveryTime.standard,
        express:
          settings.deliveryTime?.express ?? DEFAULT_SHIPPING.deliveryTime.express,
      },
    };
  } catch {
    return DEFAULT_SHIPPING;
  }
}
