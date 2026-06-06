import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'

export default async function Home() {
  const supabase = await createClient()

  // Fetch Latest Products
  const { data: latestProducts } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .order('created_at', { ascending: false })
    .limit(4)

  // Fetch Featured Products (Best Deals)
  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('featured', true)
    .order('created_at', { ascending: false })
    .limit(4)

  // Fetch Trending Products
  const { data: trendingProducts } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .order('views', { ascending: false })
    .limit(4)

  // Fetch Top Rated Products
  const { data: topRatedProducts } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .order('rating', { ascending: false })
    .limit(4)

  // Fetch Categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .limit(6)

  return (
    <main className="min-h-screen">
      {/* Hero Banner with Premium Glassmorphism */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden flex items-center justify-center min-h-[70vh]">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full opacity-50 mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 blur-[150px] rounded-full opacity-40 mix-blend-screen" />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-sm font-medium text-primary mb-4 shadow-[0_0_15px_rgba(255,107,53,0.3)]">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            Discover the Best Deals Today
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
            Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x">Perfect Product</span><br/>
            Without the Hassle.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
            Honest reviews, comprehensive buying guides, and the best deals curated just for you.
          </p>
          
          <div className="max-w-2xl mx-auto relative mt-12 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <form action="/search" method="GET" className="relative flex items-center bg-card rounded-full shadow-2xl ring-1 ring-border/50 p-2">
              <Search className="absolute left-6 text-muted-foreground" size={24} />
              <input 
                type="text" 
                name="q"
                placeholder="Search for products, brands, or categories..." 
                className="w-full h-14 pl-14 pr-4 bg-transparent focus:outline-none text-lg font-medium placeholder:text-muted-foreground/70"
                required
              />
              <button type="submit" className="bg-gradient-to-r from-primary to-accent text-primary-foreground h-12 px-8 rounded-full font-bold hover:shadow-[0_0_20px_rgba(255,107,53,0.5)] transition-all duration-300 hover:scale-105">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4 border-y border-border/50 bg-secondary/30">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-4">
          {categories?.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/category/${cat.slug}`}
              className="px-6 py-3 rounded-full border border-border/50 bg-background hover:border-primary hover:text-primary transition-colors font-medium shadow-sm"
            >
              {cat.name}
            </Link>
          ))}
          <Link 
            href="/categories"
            className="px-6 py-3 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium flex items-center gap-2"
          >
            All Categories <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Featured Products / Best Deals */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-24 px-4 bg-secondary/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-black flex items-center gap-3">
                  🔥 Best Deals
                </h2>
                <p className="text-muted-foreground mt-2 font-medium">Handpicked offers you can't miss.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending Products */}
      {trendingProducts && trendingProducts.length > 0 && (
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-black">Trending Now</h2>
                <p className="text-muted-foreground mt-2 font-medium">What everyone is buying right now.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Top Rated Products */}
      {topRatedProducts && topRatedProducts.length > 0 && (
        <section className="py-24 px-4 bg-secondary/10 relative overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-black">⭐ Top Rated</h2>
                <p className="text-muted-foreground mt-2 font-medium">Highest rated products by our experts.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {topRatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Reviews */}
      {latestProducts && latestProducts.length > 0 && (
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-black">Latest Reviews</h2>
                <p className="text-muted-foreground mt-2 font-medium">Our newest in-depth guides and reviews.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {latestProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
