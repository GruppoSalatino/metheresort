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

    // Reset stili
    useEffect(() => {
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
        document.documentElement.style.cssText = '';
        document.body.style.cssText = '';
    }, []);

    // Mostra toast
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success, {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
        if (flash?.error) {
            toast.error(flash.error, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    }, [flash]);

    // Validazione client-side
    const validateForm = () => {
        const errors = {};
        
        // Email validation
        if (!formData.email.trim()) {
            errors.email = "L'email è obbligatoria";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Inserisci un'email valida";
        }
        
        // Password validation
        if (!formData.password) {
            errors.password = "La password è obbligatoria";
        } else if (formData.password.length < 6) {
            errors.password = "La password deve avere almeno 6 caratteri";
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
        
        // Rimuovi errore quando l'utente inizia a scrivere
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
                // Gestisci errori dal server
                if (errors) {
                    setValidationErrors(errors);
                }
            }
        });
    };

    return (
        <div className="admin-auth-container">
            <div className="decorative-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
            </div>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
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
                        <i className="bi bi-envelope me-1"></i>
                        Email <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="bi bi-envelope-fill"></i>
                        </span>
                        <input
                            type="email"
                            name="email"
                            className={`form-control ${(validationErrors.email || serverErrors?.email) ? "is-invalid" : ""}`}
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="admin@example.com"
                            required
                        />
                    </div>
                    {(validationErrors.email || serverErrors?.email) && (
                        <div className="invalid-feedback">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {validationErrors.email || serverErrors?.email}
                        </div>
                    )}
                </div>

                {/* Password */}
                <div className="form-group">
                    <label className="form-label">
                        <i className="bi bi-key me-1"></i>
                        Password <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="bi bi-key-fill"></i>
                        </span>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className={`form-control ${(validationErrors.password || serverErrors?.password) ? "is-invalid" : ""}`}
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="Inserisci la tua password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="btn btn-outline-secondary"
                            tabIndex={-1}
                            disabled={loading}
                        >
                            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                        </button>
                    </div>
                    {(validationErrors.password || serverErrors?.password) && (
                        <div className="invalid-feedback">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {validationErrors.password || serverErrors?.password}
                        </div>
                    )}
                </div>

                {/* Remember me */}
                <div className="form-group form-check">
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
                        Ricordami su questo dispositivo
                    </label>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn btn-submit w-100"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Accesso in corso...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Accedi
                        </>
                    )}
                </button>

                {/* Link a register */}
                <div className="auth-links">
                    <p className="text-muted mb-2">Non hai un account admin?</p>
                    <a href="/admin/register-admin" className="btn-link">
                        <i className="bi bi-person-plus me-1"></i>
                        Registrati come Admin
                    </a>
                </div>

                {/* Note */}
                <div className="mt-4">
                    <div className="alert alert-info">
                        <i className="bi bi-info-circle me-2"></i>
                        <small>
                            Assicurati di utilizzare le credenziali corrette fornite dall'amministratore del sistema.
                        </small>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default LoginAdmin;