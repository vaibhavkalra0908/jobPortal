import { createSlice } from "@reduxjs/toolkit";

const employerSlice = createSlice({
  name: "employer",
  initialState: {
    employers: [],
  },
  reducers: {
    addEmployer(state, action) {
      state.employers.push(action.payload);
    },
  },
});
export const { addEmployer } = employerSlice.actions;
export default employerSlice.reducer;
