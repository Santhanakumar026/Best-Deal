import ProductForm from '@/components/ProductForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { id } = await params
  
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (!product) {
    notFound()
  }

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mb-4 text-sm transition-colors">
          <ArrowLeft size={16} /> Back to Products
        </Link>
        <h1 className="text-3xl font-bold">Edit Product</h1>
        <p className="text-muted-foreground mt-2">Update the details for "{product.title}".</p>
      </div>

      <ProductForm initialData={product} />
    </div>
  )
}
