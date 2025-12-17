import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/react";
import logo from '../../../../public/images/logo-methe-resort.png';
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

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    Inertia.post("/register", {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation
    });
  };

  return (
    <div className="login-card">
      {/* Logo */}
      <div className="login-logo-section">
        <img src={logo} alt="Logo" className="logo-large" />
      </div>

      {/* Form */}
      <div className="login-form-section">
        <h2 className="text-center mb-4 login-title">SignUp</h2>

        <form onSubmit={handleSubmit}>

          {/* GRID 2x2 */}
          <div className="form-grid">
            <div className="form-floating">
              <input
                type="text"
                id="registerName"
                className="form-control"
                placeholder="Nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label htmlFor="registerName">Nome</label>
            </div>

            <div className="form-floating">
              <input
                type="email"
                id="registerEmail"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="registerEmail">Email</label>
            </div>

            <div className="form-floating password-field">
              <input
                type={showPassword ? "text" : "password"}
                id="registerPassword"
                placeholder="Password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="registerPassword">Password</label>
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <EyeIcon visible={showPassword} />
              </span>
            </div>

            <div className="form-floating">
              <input
                type={showPasswordConfirm ? "text" : "password"}
                id="registerPasswordConfirm"
                className="form-control"
                placeholder="Conferma Password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
              />
              <label htmlFor="registerPasswordConfirm">Conferma Password</label>
              <span
                className="password-toggle"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
              >
                <EyeIcon visible={showPasswordConfirm} />
              </span>
            </div>
          </div>

          <button type="submit" className="btn-login">
            SignUp
          </button>
          <div className="text-center mt-2">
            <Link href="/login" className="auth-link">
              Hai un account? Hai un account? Effettua il login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
