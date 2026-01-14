import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginAdmin = () => {
    const { props } = usePage();
    const { errors: serverErrors, flash } = props;

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Mostra toast
    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        
        router.post("/admin/login-admin", formData, {
            onStart: () => setLoading(true),
            onFinish: () => setLoading(false),
        });
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <ToastContainer />
            
            <form onSubmit={handleSubmit} className="bg-white p-5 rounded-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
                <h2 className="text-center mb-4">Login Admin</h2>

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
                        required
                    />
                    {serverErrors?.email && <div className="invalid-feedback">{serverErrors.email}</div>}
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className={`form-control ${serverErrors?.password ? "is-invalid" : ""}`}
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="btn btn-outline-secondary"
                        >
                            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                        </button>
                    </div>
                    {serverErrors?.password && <div className="invalid-feedback">{serverErrors.password}</div>}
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
                    />
                    <label className="form-check-label" htmlFor="remember">Ricordami</label>
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                    {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Accesso in corso...
                        </>
                    ) : 'Accedi'}
                </button>

                {/* Link a register */}
                <div className="text-center mt-3">
                    <p className="text-muted mb-1">Non hai un account?</p>
                    <a href="/admin/register-admin" className="btn btn-link">
                        Registrati come Admin
                    </a>
                </div>
            </form>
        </div>
    );
};

export default LoginAdmin;