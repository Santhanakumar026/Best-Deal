const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://hcrvpvpkhqpxgaufupyq.supabase.co',
  'sb_publishable_KAAfVyhCsilrKeaDN5n2ZA_OGDpBa0N'
);

async function test() {
  const { data, error } = await supabase.from('categories').select('*');
  console.log('Categories:', data, error);
}

test();
