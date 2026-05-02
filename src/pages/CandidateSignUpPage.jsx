import React from "react";

import EmployerSignUp from "../components/EmployerSignUp";
import CandidateSignUp from "../components/CandidateSignUp";

export default function CandidateSignUpPage() {
  return (
    <div className="min-h-screen">
      <div className="flex mt-14">
        <div className="w-1/2 ">
          <CandidateSignUp />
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
