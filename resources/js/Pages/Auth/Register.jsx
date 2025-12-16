import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import logo from '../../../../public/images/logo-methe-resort.png';
import '../css/AuthPages.css';

const EyeIcon = ({ visible }) => (
  visible ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#b29463" viewBox="0 0 16 16">
      <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
      <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8"/>
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#b29463" viewBox="0 0 16 16">
      <path d="M13.359 11.238 2.646.525l-.708.708 12 12 .708-.708z"/>
    </svg>
  )
);

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
        <h2 className="text-center mb-4 login-title">Registrati</h2>

        <form onSubmit={handleSubmit}>

          {/* GRID 2x2 */}
          <div className="form-grid">
            <div className="form-floating">
              <input
                type="text"
                id="registerName"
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
                type={showPassword ? "text" : "password"}
                id="registerPasswordConfirm"
                placeholder="Conferma Password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
              />
              <label htmlFor="registerPasswordConfirm">Conferma Password</label>
            </div>
          </div>

          <button type="submit" className="btn-login">
            Registrati
          </button>

        </form>
      </div>
    </div>
  );
};

export default Register;
