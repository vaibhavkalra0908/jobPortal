import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { IoMailOutline } from "react-icons/io5";
import { TbMoneybag } from "react-icons/tb";
import { TbUserHexagon } from "react-icons/tb";
import { SlLocationPin } from "react-icons/sl";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoLaptopOutline } from "react-icons/io5";
import { MdAccessTime } from "react-icons/md";
import { PiSuitcaseSimpleLight } from "react-icons/pi";
export default function JobDetailsPage() {
  const { id } = useParams();
  const jobs = useSelector((state) => state.jobs.jobs);
  const job = jobs.find((job) => job.id === Number(id));
  console.log("URL se id:", id);

  function getJobIcon(type) {
    if (type === "fullTime") {
      return <PiSuitcaseSimpleLight size={26} />;
    }
    if (type === "partTime") {
      return <MdAccessTime size={26} />;
    }
    if (type === "remote") {
      return <IoLaptopOutline size={26} />;
    }
  }
  return (
    <>
      <div className="mx-36 my-8">
        {job ? (
          <div className="flex flex-col gap-8">
            <div className="flex border-2 border-gray-200 rounded-2xl ">
              <div className="my-8 p-7 ">
                <h1 className="text-3xl font-bold">{job.jobTitle}</h1>
                <p className="text-sm mb-2">{job.companyName}</p>
                <span className="text-sm text-gray-500">{job.location}</span>
              </div>
              <div className=" p-7 absolute right-34 top-50 flex">
                <button className="cursor-pointer bg-gray-200 text-black rounded-2xl px-10 py-3 mr-4 flex items-center gap-2">
                  <IoBookmarkOutline size={20} />
                  Save
                </button>
                <button className="cursor-pointer bg-blue-700 text-white rounded-2xl px-13 py-3 ">
                  Apply
                </button>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="border-1 border-gray-300 w-[60%] rounded-2xl p-7">
                <h1 className="text-2xl font-semibold pb-6">About the Job</h1>
                <p>{job.description}</p>
              </div>
              <div className=" bg-gray-100 p-7 rounded-2xl w-[40%] flex flex-col gap-4 h-fit text-xl">
                <h1 className=" flex items-center gap-2">
                  {" "}
                  <TbMoneybag size={26} />
                  {job.salaryRange} per Annum
                </h1>
                <span className="text-gray-600 font-semibold pl-8">
                  Avg Salary
                </span>
                <p className="flex items-center gap-2">
                  <TbUserHexagon size={26} /> Experience : {job.experience}
                </p>
                <p className="flex gap-2">
                  {getJobIcon(job.jobType)} Job Type : {job.jobType}
                </p>
                <p className="flex items-center gap-2">
                  {" "}
                  <IoMailOutline size={26} /> Contact : {job.contact}
                </p>
                <p className="flex items-center gap-2">
                  {" "}
                  <SlLocationPin size={26} />
                  Location : {job.location}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p>No job Found</p>
        )}
      </div>
    </>
  );
}

{
  /* <h2>{job.companyName}</h2>
            <p>{job.jobTitle}</p>
            <p>{job.description}</p>
            <p>{job.location}</p>
            <p>{job.experience}</p>
            <p>{job.location}</p>
            <p>{job.salaryRange}</p> */
}
