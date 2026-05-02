import { configureStore } from "@reduxjs/toolkit";
import candidateReducer from "../redux/features/candidateSlice";
import employerReducer from "../redux/features/employerSlice";
import jobsReducer from "../redux/features/JobsSlice";
export const store = configureStore({
  reducer: {
    candidate: candidateReducer,
    employer: employerReducer,
    jobs: jobsReducer,
  },
});
