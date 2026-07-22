import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Proposal } from "../lib/proposal";

interface ProposalsState {
  proposals: Record<string, Proposal>;
  create: (p: Proposal) => string;
  update: (id: string, patch: Partial<Proposal>) => void;
  remove: (id: string) => void;
}

export const useProposals = create<ProposalsState>()(
  persist(
    (set) => ({
      proposals: {},
      create: (p) => {
        set((state) => ({
          proposals: { ...state.proposals, [p.id]: p },
        }));
        return p.id;
      },
      update: (id, patch) => {
        set((state) => {
          const existing = state.proposals[id];
          if (!existing) return state;
          return {
            proposals: {
              ...state.proposals,
              [id]: { ...existing, ...patch, updatedAt: new Date().toISOString() },
            },
          };
        });
      },
      remove: (id) => {
        set((state) => {
          const next = { ...state.proposals };
          delete next[id];
          return { proposals: next };
        });
      },
    }),
    { name: "proposals-v1" }
  )
);
