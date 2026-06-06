import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ArrowLeft, Tags } from 'lucide-react'

export default async function CategoriesIndexPage() {
  const supabase = await createClient()

  // Fetch Categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-4 flex items-center gap-3">
            <Tags className="text-primary" size={36} /> All Categories
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse our curated categories to find exactly what you're looking for.
          </p>
        </div>

        {categories && categories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                href={`/category/${cat.slug}`}
                className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:border-primary hover:text-primary group transition-all"
              >
                <span className="text-xl font-bold group-hover:scale-105 transition-transform">{cat.name}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-xl text-muted-foreground">No categories available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  )
}
