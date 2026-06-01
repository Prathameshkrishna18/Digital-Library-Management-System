import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",

      password: ""

    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/login",

        formData

      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "email",
        res.data.email
      );

      localStorage.setItem(
        "name",
        res.data.name
      );

      localStorage.setItem(
        "isAdmin",
        res.data.isAdmin
      );

      if (res.data.isAdmin) {

        navigate(
          "/admin-dashboard"
        );

      } else {

        navigate("/dashboard");

      }

    } catch (error) {

      alert(
        error.response.data.message
      );

    }

  };

  return (

    <div className="form-container">

      <form
        className="glass-form"
        onSubmit={handleSubmit}
      >

        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button>
          Login
        </button>

      </form>

    </div>

  );
}

export default Login;