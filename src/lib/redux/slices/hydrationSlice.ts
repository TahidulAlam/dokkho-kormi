// lib/redux/slices/hydrationSlice.ts
import { createSlice } from "@reduxjs/toolkit";

interface HydrationState {
  isHydrated: boolean;
}

const initialState: HydrationState = {
  isHydrated: false,
};

export const hydrationSlice = createSlice({
  name: "hydration",
  initialState,
  reducers: {
    setHydrated: (state) => {
      state.isHydrated = true;
    },
  },
});

export const { setHydrated } = hydrationSlice.actions;
export default hydrationSlice.reducer;