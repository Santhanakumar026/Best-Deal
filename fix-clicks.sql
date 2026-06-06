-- Run this to allow clicks to be tracked (Fixes RLS Error)
ALTER TABLE product_clicks DISABLE ROW LEVEL SECURITY;

-- If you prefer keeping RLS enabled, run this instead:
-- ALTER TABLE product_clicks ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow anonymous inserts to product_clicks" ON product_clicks FOR INSERT TO public WITH CHECK (true);
-- CREATE POLICY "Allow anonymous selects on product_clicks" ON product_clicks FOR SELECT TO public USING (true);
