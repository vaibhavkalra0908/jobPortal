import React from "react";
import Navbar from "../components/Navbar";

import CandidateSignUp from "../components/CandidateSignUp";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <div className="flex mt-14">
        <div className="w-1/2 ">
          <EmployerSignUp />
        </div>
        <div className="w-1/2">
          <img
            className="w-full h-full object-cover"
            src="src/assets/image.jpg"
          />
        </div>
      </div>
    </div>
  );
}
