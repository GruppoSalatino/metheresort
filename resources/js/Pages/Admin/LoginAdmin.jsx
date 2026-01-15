import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/AdminAuth.css";

const LoginAdmin = () => {
    const { props } = usePage();
    const { errors: serverErrors, flash, old } = props;

    const [formData, setFormData] = useState({
        email: old?.email || "",
        password: "",
        remember: false
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success, { autoClose: 3000 });
        }
        if (flash?.error) {
            toast.error(flash.error, { autoClose: 5000 });
        }
    }, [flash]);

    const validateForm = () => {
        const errors = {};
        
        if (!formData.email.trim()) {
            errors.email = "Email obbligatoria";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Email non valida";
        }
        
        if (!formData.password) {
            errors.password = "Password obbligatoria";
        } else if (formData.password.length < 6) {
            errors.password = "Minimo 6 caratteri";
        }
        
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        
        if (validationErrors[name]) {
            setValidationErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setLoading(true);
        
        router.post("/admin/login-admin", formData, {
            onStart: () => setLoading(true),
            onFinish: () => setLoading(false),
            preserveScroll: true,
            preserveState: true,
            onError: (errors) => {
                if (errors) {
                    setValidationErrors(errors);
                }
            }
        });
    };

    return (
        <div className="auth-container">
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar
                newestOnTop
                closeOnClick
                pauseOnFocusLoss={false}
                draggable={false}
                pauseOnHover={false}
            />

            <form onSubmit={handleSubmit} className="auth-card">
                <div className="auth-header">
                    <div className="auth-icon">
                        <i className="bi bi-shield-check"></i>
                    </div>
                    <h2>Login Admin</h2>
                    <p>Accedi al pannello di amministrazione</p>
                </div>

                {/* Email */}
                <div className="form-group">
                    <label className="form-label">
                        Email <span className="required">*</span>
                    </label>
                    <div className="input-wrapper has-icon">
                        <i className="bi bi-envelope"></i>
                        <input
                            type="email"
                            name="email"
                            className={`form-input ${(validationErrors.email || serverErrors?.email) ? "is-invalid" : ""}`}
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="admin@example.com"
                            required
                        />
                    </div>
                    {(validationErrors.email || serverErrors?.email) && (
                        <div className="error-message">
                            <i className="bi bi-exclamation-circle"></i>
                            {validationErrors.email || serverErrors?.email}
                        </div>
                    )}
                </div>

                {/* Password */}
                <div className="form-group">
                    <label className="form-label">
                        Password <span className="required">*</span>
                    </label>
                    <div className="input-wrapper has-icon has-suffix">
                        <i className="bi bi-key"></i>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className={`form-input ${(validationErrors.password || serverErrors?.password) ? "is-invalid" : ""}`}
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="La tua password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="password-toggle"
                            tabIndex={-1}
                            disabled={loading}
                        >
                            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                        </button>
                    </div>
                    {(validationErrors.password || serverErrors?.password) && (
                        <div className="error-message">
                            <i className="bi bi-exclamation-circle"></i>
                            {validationErrors.password || serverErrors?.password}
                        </div>
                    )}
                </div>

                {/* Remember me */}
                <div className="checkbox-wrapper">
                    <input
                        type="checkbox"
                        className="checkbox-input"
                        id="remember"
                        name="remember"
                        checked={formData.remember}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    <label className="checkbox-label" htmlFor="remember">
                        Ricordami
                    </label>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn-submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="spinner"></div>
                            Accesso...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-box-arrow-in-right"></i>
                            Accedi
                        </>
                    )}
                </button>

                {/* Link a register */}
                <div className="auth-links">
                    <p>Non hai un account?</p>
                    <a href="/admin/register-admin" className="btn-link">
                        <i className="bi bi-person-plus"></i>
                        Registrati
                    </a>
                </div>

                {/* Note */}
                <div className="alert">
                    <i className="bi bi-info-circle"></i>
                    <p>Utilizza le credenziali fornite dall'amministratore</p>
                </div>
            </form>
        </div>
    );
};

export default LoginAdmin;