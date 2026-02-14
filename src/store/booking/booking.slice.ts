import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BillBreakdown } from "@/types/billBreakdown";

/* ---------------------------------------
   TYPES
--------------------------------------- */

export type ServiceCategory =
  | "CHEF"
  | "COOK"
  | "BARTENDER"
  | "WAITER"
  | "CLEANER"
  | "SINGER";


export interface BookingItem {
  menuItemId: string;
  quantity?: number;
}

export interface BookingState {
  serviceCategory: ServiceCategory[];

  bookingDate: string | null;
  startTime: string | null;
  endTime: string | null;
  guestCount: number;

  addressLine1: string;
  addressLine2: string;
  latitude: number | null;
  longitude: number | null;

  cityId: string | null;
  eventTypeId: string | null;

  menuItems: BookingItem[];
  couponCode: string | null;

  bookingNotes: string;
  specialInstructions: string;

  billBreakdown: BillBreakdown | null;
}

/* ---------------------------------------
   INITIAL STATE
--------------------------------------- */

const initialState: BookingState = {
  serviceCategory: [],

  bookingDate: null,
  startTime: null,
  endTime: null,
  guestCount: 1,

  addressLine1: "",
  addressLine2: "",
  latitude: null,
  longitude: null,

  cityId: null,
  eventTypeId: null,

  menuItems: [],
  couponCode: null,

  bookingNotes: "",
  specialInstructions: "",

  billBreakdown: null,
};

/* ---------------------------------------
   SLICE
--------------------------------------- */

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    /* -------- GENERIC FIELD SETTER -------- */
    setBookingField<K extends keyof BookingState>(
      state: BookingState,
      action: PayloadAction<{ key: K; value: BookingState[K] }>
    ) {
      state[action.payload.key] = action.payload.value;
    },

    /* -------- SERVICE CATEGORY (MULTI SELECT) -------- */
    toggleServiceCategory(
      state: BookingState,
      action: PayloadAction<ServiceCategory>
    ) {
      const exists = state.serviceCategory.includes(action.payload);

      state.serviceCategory = exists
        ? state.serviceCategory.filter(
            (s) => s !== action.payload
          )
        : [...state.serviceCategory, action.payload];
    },

    /* -------- MENU ITEMS -------- */
    addMenuItem(
      state: BookingState,
      action: PayloadAction<BookingItem>
    ) {
      const exists = state.menuItems.some(
        (item) => item.menuItemId === action.payload.menuItemId
      );

      if (!exists) {
        state.menuItems.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        });
      }
    },

    removeMenuItem(
      state: BookingState,
      action: PayloadAction<string>
    ) {
      state.menuItems = state.menuItems.filter(
        (item) => item.menuItemId !== action.payload
      );
    },

    /* -------- RESET -------- */
    resetBooking(): BookingState {
      return initialState;
    },
  },
});

/* ---------------------------------------
   EXPORTS
--------------------------------------- */

export const {
  setBookingField,
  toggleServiceCategory,
  addMenuItem,
  removeMenuItem,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
