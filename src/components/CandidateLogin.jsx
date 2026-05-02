import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CandidateLogin() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  function changeHandler(e) {
    const { name, value } = e.target;

    setLoginData({
      ...loginData,
      [name]: value,
    });
  }

  function submitHandler(e) {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem("candidates")) || [];

    const user = existingUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (user) {
      alert("Logged In SuccessFully");
      localStorage.setItem("role", "candidate");
      navigate("/viewJobs");
      console.log("logged in user :", user);
    } else {
      alert("Wrong Credentials");
    }
  }

  return (
    <>
      <form
        className="flex flex-col gap-8 border-1 mx-20 my-8 p-8 rounded-2xl"
        onSubmit={(e) => submitHandler(e)}
      >
        <h1 className="text-4xl text-center">Candidate Login</h1>

        <input
          name="email"
          onChange={changeHandler}
          value={loginData.email}
          type="text"
          placeholder="Email"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          name="password"
          onChange={changeHandler}
          value={loginData.password}
          type="text"
          placeholder="Password"
          className="border-1 p-3 rounded-2xl"
        />

        <p className="text-center">
          New to job portal?
          <span
            className="text-blue-700 cursor-pointer"
            onClick={() => navigate("/candidateSignUpPage")}
          >
            Join Now!
          </span>
        </p>
        <button className="border-1 p-3 cursor-pointer bg-blue-700 text-white rounded-2xl">
          Submit
        </button>
      </form>
    </>
  );
}
