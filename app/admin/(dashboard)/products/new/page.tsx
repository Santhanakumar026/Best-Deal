import ProductForm from '@/components/ProductForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NewProductPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mb-4 text-sm transition-colors">
          <ArrowLeft size={16} /> Back to Products
        </Link>
        <h1 className="text-3xl font-bold">Add New Product</h1>
        <p className="text-muted-foreground mt-2">Fill out the details below to publish a new product.</p>
      </div>

      <ProductForm />
    </div>
  )
}
