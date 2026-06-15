import React, { useState } from "react";
import { loginUser } from "../Services/AuthServices";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(user);

      if (response.ok) {
        const data = await response.json();
        alert("Login Successful!");
        console.log(data);

        // If JWT comes from backend:
        // localStorage.setItem("token", data.token);

      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />
        <button type="submit">Login</button>
      </form>

        {/* 👇 Register button */}
            <p>
              Don't have an account?{" "}
              <button type="button" onClick={() => navigate("/register")}>
                Register
              </button>
            </p>
    </div>
  );
};

export default Login;