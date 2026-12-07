import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useChannels } from '@/hooks/useChannels';

const mocks = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn(), user: { id: 'user-1' } }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: mocks }));

beforeEach(() => {
  mocks.rpc.mockReset();
  const query = {
    select: () => query, eq: () => query, in: () => query,
    order: () => Promise.resolve({ data: [], error: null }),
    then: (resolve: (value: unknown) => unknown) => Promise.resolve({ data: [], error: null }).then(resolve),
  };
  mocks.from.mockReturnValue(query);
});

describe('direct-message creation', () => {
  it('uses the workspace and recipient and keeps one entry for repeated creation', async () => {
    const channel = { id: 'dm-1', workspace_id: 'workspace-1', is_dm: true, is_private: true };
    mocks.rpc.mockResolvedValue({ data: channel, error: null });
    const { result } = renderHook(() => useChannels('workspace-1'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    await act(async () => {
      await result.current.createDMChannel('recipient-1');
      await result.current.createDMChannel('recipient-1');
    });
    expect(mocks.rpc).toHaveBeenCalledWith('create_dm_channel', {
      _workspace_id: 'workspace-1', _target_user_id: 'recipient-1',
    });
    expect(result.current.dmChannels).toEqual([channel]);
  });

  it('does not add a conversation when creation fails', async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: 'Not a workspace member' } });
    const { result } = renderHook(() => useChannels('workspace-1'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    await act(async () => {
      expect(await result.current.createDMChannel('recipient-1')).toEqual({ error: 'Not a workspace member' });
    });
    expect(result.current.dmChannels).toEqual([]);
  });
});