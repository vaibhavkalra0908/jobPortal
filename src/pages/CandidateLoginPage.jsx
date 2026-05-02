import React from "react";

import CandidateLogin from "../components/CandidateLogin";

export default function CandidateLoginPage() {
  return (
    <div className="min-h-screen">
      <div className="flex mt-14">
        <div className="w-1/2 ">
          <CandidateLogin />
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
