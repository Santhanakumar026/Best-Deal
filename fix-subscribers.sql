-- Enable RLS and explicitly allow anyone to subscribe (insert)
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon insert" ON subscribers;
CREATE POLICY "Allow anon insert" ON subscribers FOR INSERT TO public WITH CHECK (true);

-- Also allow anyone to view subscribers (just in case it's needed)
DROP POLICY IF EXISTS "Allow anon select" ON subscribers;
CREATE POLICY "Allow anon select" ON subscribers FOR SELECT TO public USING (true);
