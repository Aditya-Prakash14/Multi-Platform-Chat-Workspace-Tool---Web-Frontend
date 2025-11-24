import { create } from 'zustand';

export const useWorkspaceStore = create((set) => ({
  workspaces: [],
  currentWorkspace: null,
  channels: [],
  currentChannel: null,

  setWorkspaces: (workspaces) => set({ workspaces }),

  addWorkspace: (workspace) =>
    set((state) => ({
      workspaces: [...state.workspaces, workspace],
    })),

  updateWorkspace: (workspaceId, updates) =>
    set((state) => ({
      workspaces: state.workspaces.map((ws) =>
        ws.id === workspaceId ? { ...ws, ...updates } : ws
      ),
      currentWorkspace:
        state.currentWorkspace?.id === workspaceId
          ? { ...state.currentWorkspace, ...updates }
          : state.currentWorkspace,
    })),

  deleteWorkspace: (workspaceId) =>
    set((state) => ({
      workspaces: state.workspaces.filter((ws) => ws.id !== workspaceId),
      currentWorkspace:
        state.currentWorkspace?.id === workspaceId
          ? null
          : state.currentWorkspace,
    })),

  setCurrentWorkspace: (workspace) => set({ currentWorkspace: workspace }),

  setChannels: (channels) => set({ channels }),

  addChannel: (channel) =>
    set((state) => ({
      channels: [...state.channels, channel],
    })),

  updateChannel: (channelId, updates) =>
    set((state) => ({
      channels: state.channels.map((ch) =>
        ch.id === channelId ? { ...ch, ...updates } : ch
      ),
      currentChannel:
        state.currentChannel?.id === channelId
          ? { ...state.currentChannel, ...updates }
          : state.currentChannel,
    })),

  deleteChannel: (channelId) =>
    set((state) => ({
      channels: state.channels.filter((ch) => ch.id !== channelId),
      currentChannel:
        state.currentChannel?.id === channelId ? null : state.currentChannel,
    })),

  setCurrentChannel: (channel) => set({ currentChannel: channel }),

  reset: () =>
    set({
      workspaces: [],
      currentWorkspace: null,
      channels: [],
      currentChannel: null,
    }),
}));
