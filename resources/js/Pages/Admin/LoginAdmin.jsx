import React, { useState, useEffect } from "react";
import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";

const LoginAdmin = () => {
  const { errors: serverErrors } = usePage().props;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (serverErrors && serverErrors.toast) {
      toast.error(serverErrors.toast);
    }

    // Mantieni i campi corretti, cancella solo quelli con errore
    if (serverErrors) {
      if (serverErrors.email) {
        setEmail(""); // cancella solo email se errore email
      }
      if (serverErrors.password) {
        setPassword(""); // cancella solo password se errore password
      }
    }

    setLoading(false);
  }, [serverErrors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    Inertia.post("/admin/login", { email, password });
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <ToastContainer position="top-right" autoClose={3000} />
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
            className={`form-control ${serverErrors?.email ? "is-invalid" : ""}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {serverErrors?.email && (
            <div className="invalid-feedback">{serverErrors.email}</div>
          )}
        </div>

        {/* Password con toggle */}
        <div className="mb-3 position-relative">
          <label className="form-label">Password</label>
          <div className="position-relative">
            <input
              type={showPassword ? "text" : "password"}
              className={`form-control ${serverErrors?.password ? "is-invalid" : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: "2.5rem" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="position-absolute top-50 end-0 translate-middle-y btn btn-sm"
              style={{ border: "none", background: "transparent", padding: "0 0.5rem" }}
              tabIndex={-1}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
          {serverErrors?.password && (
            <div className="invalid-feedback">{serverErrors.password}</div>
          )}
        </div>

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
