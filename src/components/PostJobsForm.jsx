import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addJobs } from "../redux/features/JobsSlice";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

export default function PostJobsForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [jobData, setJobData] = useState({
    jobTitle: "",
    companyName: "",
    salaryRange: "",
    location: "",
    description: "",
    jobType: "",
    experience: "",
    contact: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (!role) {
      setMessage("Please login first ❗");

      setTimeout(() => {
        navigate("/");
      }, 2500);
    } else if (role !== "employer") {
      setMessage("Only employers can access this page ❌");

      setTimeout(() => {
        navigate("/");
      }, 2500);
    }
  }, []);

  function submitHandler(e) {
    e.preventDefault();

    const newJob = {
      ...jobData,
      id: Date.now(),
    };

    dispatch(addJobs(newJob));

    const existingData = JSON.parse(localStorage.getItem("jobs")) || [];
    localStorage.setItem("jobs", JSON.stringify([...existingData, newJob]));

    console.log(jobData);
    console.log(existingData);
    navigate("/viewJobs");
  }

  function changeHandler(e) {
    const { name, value } = e.target;

    setJobData({
      ...jobData,
      [name]: value,
    });
  }

  return (
    <>
      <div className=" flex justify-center items-center flex-col">
        {/* ✅ MESSAGE SHOW */}
        {message ? (
          <h1 className="text-2xl text-red-500">{message}</h1>
        ) : (
          <>
            <h1 className="text-2xl m-4 font-bold">POST JOB FORM</h1>
            <div className="">
              <form
                className="flex flex-col gap-5 p-5 rounded-3xl border text-sm w-[560px] h-full"
                onSubmit={submitHandler}
              >
                <input
                  onChange={changeHandler}
                  name="jobTitle"
                  type="text"
                  placeholder="Job Title"
                  className="border p-2 rounded-2xl"
                />

                <input
                  onChange={changeHandler}
                  name="companyName"
                  type="text"
                  placeholder="Company Name"
                  className="border p-2 rounded-2xl"
                />

                <input
                  onChange={changeHandler}
                  name="salaryRange"
                  type="text"
                  placeholder="Salary Range"
                  className="border p-2 rounded-2xl"
                />

                <input
                  onChange={changeHandler}
                  name="location"
                  type="text"
                  placeholder="Location"
                  className="border p-2 rounded-2xl"
                />

                <textarea
                  onChange={changeHandler}
                  name="description"
                  placeholder="Job Description"
                  className="border p-2 rounded-2xl"
                />

                <div className="flex gap-4">
                  <label>Job Type :</label>

                  <label>
                    <input
                      onChange={changeHandler}
                      type="radio"
                      name="jobType"
                      value="fullTime"
                      className="mr-2"
                    />
                    Full Time
                  </label>

                  <label>
                    <input
                      onChange={changeHandler}
                      type="radio"
                      name="jobType"
                      value="partTime"
                      className="mr-2"
                    />
                    Part Time
                  </label>

                  <label>
                    <input
                      onChange={changeHandler}
                      type="radio"
                      name="jobType"
                      value="remote"
                      className="mr-2"
                    />
                    Remote
                  </label>
                </div>

                <input
                  onChange={changeHandler}
                  name="contact"
                  type="text"
                  placeholder="Company Email"
                  className="border p-2 rounded-2xl"
                />

                <input
                  onChange={changeHandler}
                  name="experience"
                  type="text"
                  placeholder="Experience"
                  className="border p-2 rounded-2xl"
                />

                <button className="p-3 bg-blue-700 text-white rounded-2xl">
                  Submit
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </>
  );
}
