import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { ArrowLeft, SearchIcon } from 'lucide-react'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string, sort?: string }>
}) {
  const supabase = await createClient()
  const { q, sort } = await searchParams

  let products = []

  if (q) {
    // Basic ilike search on title or description
    let query = supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('status', 'published')
      .or(`title.ilike.%${q}%,description.ilike.%${q}%`)

    if (sort === 'popular') {
      query = query.order('views', { ascending: false })
    } else if (sort === 'rating') {
      query = query.order('rating', { ascending: false })
    } else {
      query = query.order('created_at', { ascending: false }) // newest default
    }

    const { data } = await query
    
    products = data || []
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black mb-4 flex items-center gap-3">
              <SearchIcon className="text-primary" size={36} /> Search Results
            </h1>
            {q ? (
              <p className="text-lg text-muted-foreground">
                Showing results for "<span className="text-foreground font-bold">{q}</span>"
              </p>
            ) : (
              <p className="text-lg text-muted-foreground">
                Please enter a search term to find products.
              </p>
            )}
          </div>

          {q && (
            <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Sort by:</span>
              <div className="relative">
                <Link href={`/search?q=${q}&sort=newest`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${!sort || sort === 'newest' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Newest</Link>
                <Link href={`/search?q=${q}&sort=popular`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sort === 'popular' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Popular</Link>
                <Link href={`/search?q=${q}&sort=rating`} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sort === 'rating' ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}>Top Rated</Link>
              </div>
            </div>
          )}
        </div>

        {q && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : q ? (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-xl text-muted-foreground">No products found matching your search.</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
