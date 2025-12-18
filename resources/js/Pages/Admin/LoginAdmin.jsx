import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { Toast, ToastContainer } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

const LoginAdmin = ({ errors = {}, toastMessage = '' }) => {
  const [email, setEmail] = useState(errors.email ? "" : (window.old?.email || ""));
  const [password, setPassword] = useState(errors.password ? "" : (window.old?.password || ""));
  const [showPassword, setShowPassword] = useState(false);
  const [showToast, setShowToast] = useState(!!toastMessage);

  const handleSubmit = (e) => {
    e.preventDefault();
    Inertia.post("/admin/login", { email, password });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center">Login Admin</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* Email */}
        <div className="mb-3 position-relative">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        {/* Password con toggle */}
        <div className="mb-3 position-relative">
          <label className="form-label">Password</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="btn border-0 bg-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
            </button>
          </div>
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>

        <button type="submit" className="btn btn-dark w-100">Accedi</button>
      </form>

      {/* Toast */}
      <ToastContainer position="top-end" className="p-3">
        <Toast bg="danger" show={showToast} onClose={() => setShowToast(false)} delay={5000} autohide>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default LoginAdmin;
