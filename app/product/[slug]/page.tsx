import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Star, FileText, CalendarDays } from 'lucide-react'
import AffiliateButton from '@/components/AffiliateButton'
import { ShareButtons } from '@/components/ShareButtons'
import ProductCard from '@/components/ProductCard'

export default async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const supabase = await createClient()
  const { slug } = await params

  const { data: product } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('slug', slug)
    .single()

  if (!product) {
    notFound()
  }

  // Fetch Related Products
  let relatedProducts: any[] = []
  if (product.category_id) {
    const { data } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('category_id', product.category_id)
      .neq('id', product.id)
      .limit(4)
    if (data) relatedProducts = data
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link href="/" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden glass-card p-4 h-fit">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
              {product.categories && (
                <Link href={`/category/${product.categories.slug}`} className="text-primary font-medium hover:underline mb-2 inline-block">
                  {product.categories.name}
                </Link>
              )}
              <h1 className="text-4xl md:text-5xl font-black leading-tight">{product.title}</h1>
              
              <div className="flex items-center gap-4 mt-4 flex-wrap">
                <div className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-500/10 px-3 py-1.5 rounded-lg w-fit">
                  <Star fill="currentColor" size={20} />
                  <span>{product.rating} / 5.0</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-lg w-fit text-sm font-medium">
                  <CalendarDays size={18} />
                  <span>Updated {new Date(product.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {product.description}
            </p>

            <AffiliateButton product={product} isLarge={true} />
            <ShareButtons title={product.title} />

            {/* Review Section */}
            {product.review && (
              <div className="pt-8 border-t border-border/50">
                <div className="glass-card p-8 rounded-2xl">
                  <h3 className="font-bold text-2xl mb-4 flex items-center gap-2 border-b border-border/50 pb-4">
                    <FileText className="text-primary" /> Full Review
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {product.review}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-border/50">
            <h2 className="text-3xl font-black mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
