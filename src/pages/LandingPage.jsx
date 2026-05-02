import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen ">
      <div className="flex mt-14">
        <div className="w-1/2 justify-center flex flex-col items-center gap-10">
          <div>
            <button
              className="bg-blue-700 rounded-2xl border-0 text-white px-10 py-5 text-2xl tracking-wide cursor-pointer"
              onClick={() => navigate("/candidateSignUpPage")}
            >
              Candidate Sign up
            </button>
            <span className="text-gray-400 mx-4 text-2xl">or</span>
            <button
              className="rounded-2xl border-0 text-blue-700 border-blue-700 border-2 tracking-wide px-10 py-5 text-2xl cursor-pointer"
              onClick={() => navigate("/candidateLoginPage")}
            >
              Candidate Login
            </button>
          </div>
          <div>
            <button
              className="bg-blue-700 rounded-2xl border-0 text-white px-10 py-5 text-2xl tracking-wide cursor-pointer"
              onClick={() => navigate("/employerSignUpPage")}
            >
              Employer Sign up
            </button>
            <span className="text-gray-400 mx-4 text-2xl">or</span>
            <button
              className="rounded-2xl border-0 text-blue-700 border-blue-700 border-2 tracking-wide px-10 py-5 text-2xl cursor-pointer"
              onClick={() => navigate("/employerLoginPage")}
            >
              Employer Login
            </button>
          </div>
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
