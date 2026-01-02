import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/* ---------------- TYPES ---------------- */

export interface ServicesOverviewState {
  partners: any[];
  menus: any[];
  events: any[];
}

/* ---------------- INITIAL STATE ---------------- */

const initialState: ServicesOverviewState = {
  partners: [],
  menus: [],
  events: [],
};

/* ---------------- SLICE ---------------- */

const servicesOverviewSlice = createSlice({
  name: "servicesOverview",
  initialState,
  reducers: {
    setOverviewData(
      state,
      action: PayloadAction<ServicesOverviewState>
    ) {
      state.partners = action.payload.partners;
      state.menus = action.payload.menus;
      state.events = action.payload.events;
    },
    // reset state to initial state
    clearOverviewData() {
      return initialState;
    },
  },
});

/* ---------------- EXPORTS ---------------- */

export const {
  setOverviewData,
  clearOverviewData,
} = servicesOverviewSlice.actions;

export default servicesOverviewSlice.reducer;
