import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { CalendarDays, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Blog & Buying Guides | Buying Guide',
  description: 'Read our latest reviews, tips, and buying guides.',
}

export default async function BlogPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Blog & Guides</h1>
          <p className="text-xl text-muted-foreground">Expert advice to help you make the right choice.</p>
        </div>

        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div key={post.id} className="glass-card rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300 flex flex-col">
                {post.image && (
                  <Link href={`/blog/${post.slug}`} className="block relative h-56 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                )}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-3">
                    <CalendarDays size={16} />
                    <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors mb-4 block">
                    <h2 className="font-bold text-2xl line-clamp-2 leading-tight">{post.title}</h2>
                  </Link>
                  <p className="text-muted-foreground line-clamp-3 mb-6 flex-grow">
                    {post.content.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                  </p>
                  <Link 
                    href={`/blog/${post.slug}`} 
                    className="inline-flex items-center gap-2 text-primary font-bold hover:underline w-fit"
                  >
                    Read Article <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl">
            <p className="text-xl text-muted-foreground">No articles published yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}
