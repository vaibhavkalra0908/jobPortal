import React from "react";

export default function JobSideBar() {
  return (
    <div className="w-[400px] min-h-screen rounded-2xl ml-20 flex flex-col gap-5">
      <div className=" rounded-2xl px-5 py-8  bg-white flex flex-col gap-6">
        <h2>Vaibhav Kalra</h2>
        <p>bio</p>
        <p>Location</p>
        <p>Company Name</p>
      </div>
      <div className="rounded-2xl p-5 bg-white">
        <h4>Applied Jobs</h4>
      </div>
    </div>
  );
}
