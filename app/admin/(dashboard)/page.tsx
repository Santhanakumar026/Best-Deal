import { createClient } from '@/lib/supabase/server'
import { Package, Tags, ArrowRight, Star, MousePointerClick } from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch counts
  const { count: productsCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })

  const { count: categoriesCount } = await supabase
    .from('categories')
    .select('*', { count: 'exact', head: true })

  const { count: featuredCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })
    .eq('featured', true)

  const { count: clicksCount } = await supabase
    .from('product_clicks')
    .select('*', { count: 'exact', head: true })

  // Fetch recent products
  const { data: recentProducts } = await supabase
    .from('products')
    .select('id, title, created_at, category_id, categories(name), product_clicks(id)')
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back! Here is an overview of your store.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="p-4 bg-primary/20 text-primary rounded-lg">
            <Package size={28} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Products</p>
            <p className="text-3xl font-bold">{productsCount || 0}</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="p-4 bg-accent/20 text-accent rounded-lg">
            <Tags size={28} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Categories</p>
            <p className="text-3xl font-bold">{categoriesCount || 0}</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="p-4 bg-yellow-500/20 text-yellow-500 rounded-lg">
            <Star size={28} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Featured Products</p>
            <p className="text-3xl font-bold">{featuredCount || 0}</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="p-4 bg-green-500/20 text-green-500 rounded-lg">
            <MousePointerClick size={28} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Product Clicks</p>
            <p className="text-3xl font-bold">{clicksCount || 0}</p>
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="glass-card rounded-xl border border-border/50 overflow-hidden">
        <div className="p-6 border-b border-border/50 flex justify-between items-center">
          <h2 className="text-xl font-bold">Recent Products</h2>
          <Link href="/admin/products" className="text-sm text-primary flex items-center gap-1 hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                <th className="px-6 py-4 font-medium">Product Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Clicks</th>
                <th className="px-6 py-4 font-semibold">Added On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {recentProducts && recentProducts.length > 0 ? (
                recentProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{product.title}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {product.categories ? product.categories.name : 'Uncategorized'}
                    </td>
                    <td className="px-6 py-4 font-bold text-green-500">
                      {product.product_clicks?.length || 0}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(product.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    No products found. Start by adding some!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
