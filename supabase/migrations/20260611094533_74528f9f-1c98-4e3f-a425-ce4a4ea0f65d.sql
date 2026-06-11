-- 1) Block non-admin writes on user_roles (explicit, in addition to default deny)
DROP POLICY IF EXISTS "Block non-admin role inserts" ON public.user_roles;
CREATE POLICY "Block non-admin role inserts"
ON public.user_roles
AS RESTRICTIVE
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Block non-admin role updates" ON public.user_roles;
CREATE POLICY "Block non-admin role updates"
ON public.user_roles
AS RESTRICTIVE
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Block non-admin role deletes" ON public.user_roles;
CREATE POLICY "Block non-admin role deletes"
ON public.user_roles
AS RESTRICTIVE
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- 2) translations_cache: deny all client writes (server role only)
DROP POLICY IF EXISTS "No client writes on translations_cache" ON public.translations_cache;
CREATE POLICY "No client writes on translations_cache"
ON public.translations_cache
AS RESTRICTIVE
FOR ALL
TO anon, authenticated
USING (false)
WITH CHECK (false);

-- 3) Restrict scam_upvotes SELECT to authenticated only (no anonymous enumeration)
REVOKE SELECT ON public.scam_upvotes FROM anon;