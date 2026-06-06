import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function test() {
  const { data: products } = await supabase.from('products').select('id').limit(1)
  if (!products || products.length === 0) {
    console.log("No products found to test click.")
    return
  }
  const productId = products[0].id
  console.log("Testing insert for product:", productId)
  
  const { error } = await supabase.from('product_clicks').insert([{ product_id: productId }])
  if (error) {
    console.error("ERROR INSERTING CLICK:", error)
  } else {
    console.log("SUCCESS! Click inserted.")
  }
}

test()
