import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  function handleLogout() {
    localStorage.removeItem("role");
    navigate("/"); // ya login page
  }
  return (
    <div className="flex justify-around h-[70px] py-11 items-center border-b-3 border-b-blue-600 shadow-lg">
      <div className="text-2xl cursor-pointer" onClick={() => navigate("/")}>
        JOB PORTAL
      </div>
      <div className="flex">
        <ul className="list-none flex gap-7">
          <li>People</li>
          <li>Jobs</li>
          <li>More</li>
        </ul>
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="cursor-pointer bg-blue-700 py-3 px-7 rounded-4xl text-white"
        >
          Join Now!
        </button>
        <button
          onClick={() => navigate("candidateLoginPage")}
          className="cursor-pointer py-3 px-9 rounded-4xl text-blue-700 border-1"
        >
          Sign in
        </button>
        {role && (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-xl cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
