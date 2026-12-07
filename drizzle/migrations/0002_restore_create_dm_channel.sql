CREATE OR REPLACE FUNCTION public.create_dm_channel(_workspace_id uuid, _target_user_id uuid)
RETURNS public.chat_channels
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_user_a uuid;
  v_user_b uuid;
  v_name text;
  v_channel public.chat_channels;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501';
  END IF;
  IF _workspace_id IS NULL THEN
    RAISE EXCEPTION 'Workspace is required' USING ERRCODE = '22023';
  END IF;
  IF _target_user_id IS NULL OR _target_user_id = v_user_id THEN
    RAISE EXCEPTION 'Invalid direct message recipient' USING ERRCODE = '22023';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.chat_workspaces w
    WHERE w.id = _workspace_id AND (
      w.created_by = v_user_id OR EXISTS (
        SELECT 1 FROM public.chat_channel_members m
        JOIN public.chat_channels c ON c.id = m.channel_id
        WHERE m.user_id = v_user_id AND c.workspace_id = _workspace_id
      )
    )
  ) THEN
    RAISE EXCEPTION 'You are not a member of this workspace' USING ERRCODE = '42501';
  END IF;
  v_user_a := least(v_user_id, _target_user_id);
  v_user_b := greatest(v_user_id, _target_user_id);
  PERFORM pg_advisory_xact_lock(hashtextextended(_workspace_id::text || ':' || v_user_a::text || ':' || v_user_b::text, 0));
  SELECT c.* INTO v_channel
  FROM public.chat_channels c
  WHERE c.workspace_id = _workspace_id AND c.is_dm AND c.is_private
    AND EXISTS (SELECT 1 FROM public.chat_channel_members m WHERE m.channel_id = c.id AND m.user_id = v_user_id)
    AND EXISTS (SELECT 1 FROM public.chat_channel_members m WHERE m.channel_id = c.id AND m.user_id = _target_user_id)
    AND (SELECT count(*) FROM public.chat_channel_members m WHERE m.channel_id = c.id) = 2
  ORDER BY c.created_at, c.id LIMIT 1;
  IF v_channel.id IS NOT NULL THEN RETURN v_channel; END IF;
  SELECT string_agg(COALESCE(p.display_name, 'User'), ', ' ORDER BY p.user_id)
  INTO v_name FROM public.profiles p WHERE p.user_id IN (v_user_a, v_user_b);
  INSERT INTO public.chat_channels (workspace_id, name, is_dm, is_private, created_by)
  VALUES (_workspace_id, COALESCE(NULLIF(btrim(v_name), ''), 'Direct message'), true, true, v_user_id)
  RETURNING * INTO v_channel;
  INSERT INTO public.chat_channel_members (channel_id, user_id, role)
  VALUES (v_channel.id, v_user_id, 'admin'), (v_channel.id, _target_user_id, 'member');
  RETURN v_channel;
END;
$function$;
REVOKE ALL ON FUNCTION public.create_dm_channel(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_dm_channel(uuid, uuid) TO authenticated, service_role;