import { createSlice } from "@reduxjs/toolkit";

const existingData = JSON.parse(localStorage.getItem("jobs")) || [];

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: existingData,
  },
  reducers: {
    addJobs(state, action) {
      state.jobs.push(action.payload);

      localStorage.setItem("jobs", JSON.stringify(state.jobs));
    },
  },
});

export const { addJobs } = jobsSlice.actions;
export default jobsSlice.reducer;
