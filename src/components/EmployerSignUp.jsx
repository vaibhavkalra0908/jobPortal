import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployer } from "../redux/features/employerSlice";
import { useDispatch } from "react-redux";

export default function EmployerSignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    designation: "",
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
    dispatch(addEmployer(formData));

    const existingData = JSON.parse(localStorage.getItem("employers")) || [];
    localStorage.setItem(
      "employers",
      JSON.stringify([...existingData, formData]),
    );
    navigate("/employerLoginPage");
    console.log(existingData);
  }

  return (
    <>
      <form
        className="flex flex-col gap-8 border-1 mx-20 my-8 p-8 rounded-2xl"
        onSubmit={submitHandler}
      >
        <h1 className="text-4xl text-center">Employer Sign Up</h1>
        <input
          onChange={changeHandler}
          name="fullname"
          type="text"
          placeholder="Full Name"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          onChange={changeHandler}
          name="email"
          type="text"
          placeholder="Email"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          onChange={changeHandler}
          name="password"
          type="text"
          placeholder="Password"
          className="border-1 p-3 rounded-2xl"
        />
        <input
          onChange={changeHandler}
          name="designation"
          type="text"
          placeholder="Designation"
          className="border-1 p-3 rounded-2xl"
        />
        <p className="text-center">
          Already Created?
          <span
            className="text-blue-700 cursor-pointer ml-2"
            onClick={() => navigate("/employerLoginPage")}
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
