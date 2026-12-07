ALTER POLICY "users own their router steps" ON public.redactor_router_steps TO authenticated USING (user_id = auth.uid()) WITH CHECK (
  user_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.redactor_model_routers r
    WHERE r.id = redactor_router_steps.router_id AND r.user_id = auth.uid()
  )
  AND (
    provider_key_id IS NULL OR EXISTS (
      SELECT 1 FROM public.redactor_provider_keys k
      WHERE k.id = redactor_router_steps.provider_key_id AND k.user_id = auth.uid()
    )
  )
);