import React from "react";
import LandingPage from "./pages/LandingPage";
import { Route, Routes } from "react-router-dom";
import EmployerSignUpPage from "./pages/EmployerSignUpPage";
import CandidateSignUp from "./components/CandidateSignUp";
import CandidateLogin from "./components/CandidateLogin";
import CandidateLoginPage from "./pages/CandidateLoginPage";
import EmployerLoginPage from "./pages/EmployerLoginPage";
import CandidateSignUpPage from "./pages/CandidateSignUpPage";
import ViewJobsPage from "./pages/ViewJobsPage";

import JobDetailsPage from "./pages/JobDetailsPage";
import EmployerDashboard from "./pages/EmployerDashboard";
import Navbar from "./components/Navbar";
import EmployerPostedJobsPage from "./pages/EmployerPostedJobsPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/candidateSignUpPage" element={<CandidateSignUpPage />} />
        <Route path="/employerSignUpPage" element={<EmployerSignUpPage />} />
        <Route path="/candidateSignUp" element={<CandidateSignUp />} />
        <Route path="/candidateLogin" element={<CandidateLogin />} />
        <Route path="/candidateLoginPage" element={<CandidateLoginPage />} />
        <Route path="/employerLoginPage" element={<EmployerLoginPage />} />
        <Route path="/viewJobs" element={<ViewJobsPage />} />

        <Route path="/jobDetails/:id" element={<JobDetailsPage />} />
        <Route path="/employerDashboard" element={<EmployerDashboard />} />
        <Route
          path="/employerPostedJobsPage"
          element={<EmployerPostedJobsPage />}
        />
      </Routes>
    </>
  );
}

export default App;
