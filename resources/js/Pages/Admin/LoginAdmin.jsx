import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const LoginAdmin = () => {
  const { props } = usePage();
  const { errors: serverErrors, flash, old } = props;

  // Stato dei campi
  const [formData, setFormData] = useState({
    email: old?.email || "",
    password: old?.password || "",
    remember: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mostra toast errori o successi
  useEffect(() => {
    if (flash?.success) {
      toast.success(flash.success);
    }
    // Gli errori vengono già mostrati nei campi del form
  }, [flash]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Submit login
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    router.post("/admin/login", formData, {
      onStart: () => setLoading(true),
      onFinish: () => setLoading(false),
      preserveScroll: true,
      preserveState: true,
    });
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />

      {/* Form login */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-4 shadow-lg w-100"
        style={{ maxWidth: "400px" }}
        autoComplete="off"
      >
        <h2 className="text-center mb-4 fw-bold">Login Admin</h2>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className={`form-control ${serverErrors?.email ? "is-invalid" : ""}`}
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
          {serverErrors?.email && (
            <div className="invalid-feedback">{serverErrors.email}</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-3 position-relative">
          <label className="form-label">Password</label>
          <div className="position-relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className={`form-control ${serverErrors?.password ? "is-invalid" : ""}`}
              value={formData.password}
              onChange={handleChange}
              style={{ paddingRight: "2.5rem" }}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="position-absolute top-50 end-0 translate-middle-y btn btn-sm"
              style={{ border: "none", background: "transparent", padding: "0 0.5rem" }}
              tabIndex={-1}
              disabled={loading}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
          {serverErrors?.password && (
            <div className="invalid-feedback">{serverErrors.password}</div>
          )}
        </div>

        {/* Remember me */}
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="remember"
            name="remember"
            checked={formData.remember}
            onChange={handleChange}
            disabled={loading}
          />
          <label className="form-check-label" htmlFor="remember">
            Ricordami
          </label>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="btn btn-dark w-100 d-flex justify-content-center align-items-center"
          disabled={loading}
        >
          {loading && (
            <div className="spinner-border spinner-border-sm me-2" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
          {loading ? "Accesso in corso..." : "Accedi"}
        </button>
      </form>
    </div>
  );
};

export default LoginAdmin;