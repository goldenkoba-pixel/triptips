DROP POLICY IF EXISTS "Users can update own pending reports" ON public.scam_reports;

CREATE POLICY "Users can update own pending reports"
ON public.scam_reports
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id AND status = 'pending')
WITH CHECK (auth.uid() = user_id AND status = 'pending');