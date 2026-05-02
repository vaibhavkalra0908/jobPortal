import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addCandidate } from "../redux/features/candidateSlice";

export default function CandidateSignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  function changeHandler(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function submitHandler(e) {
    e.preventDefault();

    dispatch(addCandidate(formData));

    const existingData = JSON.parse(localStorage.getItem("candidates")) || [];
    localStorage.setItem(
      "candidates",
      JSON.stringify([...existingData, formData]),
    );
    console.log(existingData);

    navigate("/CandidateLoginPage");

    console.log("form submitted");
  }

  return (
    <>
      <form
        className="flex flex-col gap-8 border-1 mx-20 my-8 p-8 rounded-2xl"
        onSubmit={submitHandler}
      >
        <h1 className="text-4xl text-center">Candidate Sign Up</h1>
        <input
          name="fullName"
          onChange={changeHandler}
          value={formData.fullName}
          type="text"
          placeholder="Full Name"
          className="border-1 p-3 rounded-2xl"
        />

        <input
          name="email"
          onChange={changeHandler}
          value={formData.email}
          type="text"
          placeholder="Email"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          name="password"
          onChange={changeHandler}
          value={formData.password}
          type="text"
          placeholder="Password"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          name="phone"
          onChange={changeHandler}
          value={formData.phone}
          type="text"
          placeholder="Phone Number"
          className="border-1 p-3 rounded-2xl"
        />
        <p className="text-center">
          Already Created?
          <span
            className="text-blue-700 cursor-pointer ml-2"
            onClick={() => navigate("/candidateLoginPage")}
          >
            Login
          </span>
        </p>
        <button className="border-1 p-3 cursor-pointer bg-blue-700 text-white rounded-2xl">
          Submit
        </button>
      </form>
    </>
  );
}
