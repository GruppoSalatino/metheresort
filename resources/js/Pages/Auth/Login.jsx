import React, { useState } from "react";
import logo from '../../../../public/images/loghi/logo-methe-resort.png'
import { useForm } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import '../css/AuthPages.css';

const EyeIcon = ({ visible }) => (
  visible ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#b29463" viewBox="0 0 16 16">
      <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
      <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#b29463" viewBox="0 0 16 16">
      <path d="m10.79 12.912-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7 7 0 0 0 2.79-.588M5.21 3.088A7 7 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474z"/>
      <path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829zm4.95.708-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12z"/>
    </svg>
  )
);

const Login = () => {
  const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    post("/login");
  };

  return (
    <div className="login-card">
      {/* Sezione Logo */}
      <div className="login-logo-section">
        <img src={logo} alt="Logo" className="logo-large" />
      </div>

      {/* Sezione Form */}
      <div className="login-form-section">
        <h2 className="text-center mb-4 login-title">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="loginEmail"
              placeholder="Email"
              value={data.email}
              onChange={(e) => setData("email", e.target.value)}
              required
            />
            <label htmlFor="loginEmail">Email</label>
            {errors.email && (
              <div className="text-danger small mt-1">{errors.email}</div>
            )}
          </div>

          <div className="form-floating password-field mb-2">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              id="loginPassword"
              placeholder="Password"
              value={data.password}
              onChange={(e) => setData("password", e.target.value)}
              required
            />
            <label htmlFor="loginPassword">Password</label>
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              <EyeIcon visible={showPassword} />
            </span>
          </div>

          {/* Link sotto la password */}
          <div className="d-flex justify-content-between mb-3">
            <Link href="#" className="auth-link">
              Hai dimenticato la password?
            </Link>
          </div>

          <button type="submit" className="btn-login">Login</button>
          <div className="text-center mt-3 ">
            <Link href="/register" className="auth-link">
              Non hai un account? Registrati
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
