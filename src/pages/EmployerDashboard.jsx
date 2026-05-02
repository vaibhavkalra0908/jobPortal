import React from "react";
import PostJobsForm from "../components/PostJobsForm";
import { useNavigate } from "react-router-dom";

export default function EmployerDashboard() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex mx-20 gap-10">
        <div className="w-full">
          <PostJobsForm />
        </div>

        <div className="flex flex-col w-full gap-3 mt-16 justify-center ">
          <button
            className="border-blue-700 border-4 bg-white text-blue-700 px-6 py-14 rounded-2xl text-5xl  cursor-pointer"
            onClick={() => navigate("/employerPostedJobsPage")}
          >
            View Posted jobs
          </button>
          <span className="font-bold text-center text-3xl">OR</span>
          <button
            className="border-blue-700 border-4 bg-white text-blue-700 px-6 py-14 rounded-2xl text-5xl  cursor-pointer"
            onClick={() => navigate("/viewJobs")}
          >
            Browse Jobs
          </button>
        </div>
      </div>
    </>
  );
}
