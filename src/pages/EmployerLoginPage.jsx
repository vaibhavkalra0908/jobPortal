import React from "react";

import EmployerLogin from "../components/EmployerLogin";

export default function EmployerLoginPage() {
  return (
    <div className="min-h-screen">
      <div className="flex mt-14">
        <div className="w-1/2 ">
          <EmployerLogin />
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
