import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/ProductCard'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function CategoryPage({ 
  params,
  searchParams,
}: { 
  params: Promise<{ slug: string }>
  searchParams: Promise<{ sort?: string }>
}) {
  const supabase = await createClient()
  const { slug } = await params
  const { sort } = await searchParams

  // Fetch category
  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!category) {
    notFound()
  }

  // Fetch products in category
  let query = supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('category_id', category.id)
    .eq('status', 'published')

  if (sort === 'popular') {
    query = query.order('views', { ascending: false })
  } else if (sort === 'rating') {
    query = query.order('rating', { ascending: false })
  } else {
    query = query.order('created_at', { ascending: false }) // newest default
  }

  const { data: products } = await query

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black mb-4">{category.name}</h1>
            <p className="text-lg text-muted-foreground">
              Explore our top-rated products in the {category.name} category.
            </p>
          </div>
          
          <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Sort by:</span>
            <div className="relative">
              <Link href={`/category/${category.slug}?sort=newest`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${!sort || sort === 'newest' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Newest</Link>
              <Link href={`/category/${category.slug}?sort=popular`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sort === 'popular' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Popular</Link>
              <Link href={`/category/${category.slug}?sort=rating`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sort === 'rating' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Top Rated</Link>
            </div>
          </div>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-xl text-muted-foreground">No products found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
