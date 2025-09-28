import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add login logic here (API call, validation, etc.)
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="d-flex justify-content-end align-items-center min-vh-100 p-5">
      <div
        className="login-container bg-white p-5 rounded shadow"
        style={{ maxWidth: "400px", width: "100%", minHeight: "650px" }}
      >
        <h2 className="mb-5 text-center ">Welcome to Listopick</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
            <p className="text-center">
              <a href="/otp" className="signup-link">
                  Forgot Password?
              </a>
            </p>
          <p className="text-center">
            Not on Listopick yet?{" "}
            <a href="/signup" className="signup-link">
              Sign Up
            </a>
          </p>
          <button
            type="submit"
            className="btn btn-primary w-100 mb-3">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
