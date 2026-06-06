import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CalendarDays, Eye } from 'lucide-react'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const supabase = await createClient()
  const { slug } = await params
  
  const { data: post } = await supabase
    .from('posts')
    .select('title, content')
    .eq('slug', slug)
    .single()

  if (!post) return { title: 'Not Found' }

  return {
    title: `${post.title} | Buying Guide`,
    description: post.content.replace(/<[^>]*>?/gm, '').substring(0, 160),
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const supabase = await createClient()
  const { slug } = await params

  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!post) {
    notFound()
  }

  // Increment view count asynchronously
  supabase.rpc('increment_post_views', { post_id: post.id }).then()

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/blog" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 mb-8 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        {post.image && (
          <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-12 shadow-2xl relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 z-10" />
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="flex items-center gap-6 mb-8 text-muted-foreground font-medium">
          <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full">
            <CalendarDays size={18} className="text-primary" />
            <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full">
            <Eye size={18} className="text-primary" />
            <span>{post.views} Views</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-12">{post.title}</h1>

        <div className="glass-card p-8 md:p-12 rounded-3xl">
          <div 
            className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-2xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </div>
  )
}
