import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface ClientState {
  metrics: Record<string, number>;
}
const initialState: ClientState = {
  metrics: {},
};
const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {
    setMetrics(state, action: PayloadAction<Record<string, number>>) {
      state.metrics = action.payload;
    },
  },
});

export const { setMetrics } = clientSlice.actions;
export default clientSlice.reducer;
