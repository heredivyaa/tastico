// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./auth/auth.slice";
import bookingReducer from "./booking/booking.slice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    booking: bookingReducer,
  },
});

// TYPES (IMPORTANT)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
