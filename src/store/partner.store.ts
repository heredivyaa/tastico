import { create } from "zustand";

interface PartnerState {
  profileId: string | null;
  setProfileId: (id: string) => void;
}

export const usePartnerStore = create<PartnerState>((set) => ({
  profileId: null,
  setProfileId: (id) => set({ profileId: id }),
}));
