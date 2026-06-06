import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/navigation'

export async function POST(request: Request) {
  try {
    const { productId } = await request.json()

    if (!productId) {
      return NextResponse.json({ error: 'Missing product ID' }, { status: 400 })
    }

    const supabase = await createClient()
    const { error } = await supabase.from('product_clicks').insert([{ product_id: productId }])
    
    if (error) {
      console.error('Supabase Insert Error:', error.message)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Failed to log click:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
