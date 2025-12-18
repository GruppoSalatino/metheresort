import React, { useState, useEffect } from "react";
import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginAdmin = () => {
  const { errors: serverErrors, old } = usePage().props;

  const [email, setEmail] = useState(old?.email || "");
  const [password, setPassword] = useState(old?.password || "");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Contatore tentativi e ritardo progressivo
  const [attempts, setAttempts] = useState(0);
  const [blockedUntil, setBlockedUntil] = useState(null);

  useEffect(() => {
    if (serverErrors?.toast) {
      toast.error(serverErrors.toast);
    }
    setLoading(false);
  }, [serverErrors]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const now = new Date();

    // Se bloccato
    if (blockedUntil && now < blockedUntil) {
      alert("Riprova più tardi");
      return;
    }

    setLoading(true);

    Inertia.post("/admin/login", { email, password }, {
      onError: () => {
        setLoading(false);

        // Incrementa tentativi
        let newAttempts = attempts + 1;
        setAttempts(newAttempts);

        // Calcola ritardo progressivo
        let delayMinutes = 0;
        if (newAttempts > 5) {
          delayMinutes = Math.min((newAttempts - 5) * 0.5, 2); // massimo 2 minuti
        }

        if (delayMinutes > 0) {
          const unblockTime = new Date();
          unblockTime.setMinutes(unblockTime.getMinutes() + delayMinutes);
          setBlockedUntil(unblockTime);
        }

        // Se oltre massimo tentativi, blocca con alert
        if (delayMinutes === 2) {
          alert("Riprova più tardi");
        }
      }
    });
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

        {/* Password */}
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

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-dark w-100 d-flex justify-content-center align-items-center"
          disabled={loading || (blockedUntil && new Date() < blockedUntil)}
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
