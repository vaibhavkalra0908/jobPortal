import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import JobSideBar from "../components/JobSideBar";
import { useNavigate } from "react-router-dom";

export default function ViewJobsPage() {
  const navigate = useNavigate();
  const jobs = useSelector((state) => state.jobs.jobs);

  const [message, setMessage] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (!role) {
      setMessage("Please login first ❗");

      setTimeout(() => {
        navigate("/");
      }, 2500);
    }
  }, []);
  return (
    <>
      {message ? (
        <h1 className="text-2xl text-red-500 text-center">{message}</h1>
      ) : (
        <div className="flex bg-[#F4F2EE] p-11 gap-12">
          <JobSideBar />
          <div className="bg-white w-full  rounded-2xl h-fit mr-20">
            <h1 className="text-5xl m-10 font-bold">Top Jobs For You</h1>

            {jobs.length === 0 ? (
              <p>No jobs posted yet</p>
            ) : (
              jobs.map((job, index) => (
                <div key={index} className="px-10 py-5 flex flex-col ">
                  <h2 className="text-2xl text-blue-700">{job.jobTitle}</h2>
                  <div className="flex justify-between items-center">
                    <p>
                      {job.companyName} · {job.location} (role)
                    </p>
                    <button
                      onClick={() => navigate(`/jobDetails/${job.id}`)}
                      className="bg-blue-700 py-2 px-4 text-white rounded-lg cursor-pointer"
                    >
                      View Job
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
}
