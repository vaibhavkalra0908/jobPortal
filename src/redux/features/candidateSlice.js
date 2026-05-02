import { createSlice } from "@reduxjs/toolkit";

const candidateSlice = createSlice({
  name: "candidate",
  initialState: {
    candidates: [],
  },
  reducers: {
    addCandidate(state, action) {
      state.candidates.push(action.payload);
    },
  },
});
export const { addCandidate } = candidateSlice.actions;
export default candidateSlice.reducer;
