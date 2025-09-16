import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface WorkerState {
  metrics: Record<string, number>;
}
const initialState: WorkerState = {
  metrics: {},
};
const workerSlice = createSlice({
  name: "worker",
  initialState,
  reducers: {
    setMetrics(state, action: PayloadAction<Record<string, number>>) {
      state.metrics = action.payload;
    },
  },
});

export const { setMetrics } = workerSlice.actions;
export default workerSlice.reducer;
