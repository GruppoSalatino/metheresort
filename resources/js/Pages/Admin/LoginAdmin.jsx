import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

    // Reset completo degli stili quando il componente si monta
    useEffect(() => {
        // 1. Reset dark mode
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
        
        // 2. Rimuovi eventuali stili inline rimasti
        document.documentElement.style.cssText = '';
        document.body.style.cssText = '';
        
        // 3. Forza il reload dei font e icone Bootstrap
        const bootstrapIcons = document.querySelector('link[href*="bootstrap-icons"]');
        if (bootstrapIcons) {
            const href = bootstrapIcons.href;
            bootstrapIcons.remove();
            const newLink = document.createElement('link');
            newLink.rel = 'stylesheet';
            newLink.href = href + '?v=' + Date.now();
            document.head.appendChild(newLink);
        }
        
        // 4. Forza reload CSS di Bootstrap se presente
        const bootstrapCSS = document.querySelector('link[href*="bootstrap"]');
        if (bootstrapCSS && !bootstrapCSS.href.includes('bootstrap-icons')) {
            const href = bootstrapCSS.href;
            bootstrapCSS.remove();
            const newLink = document.createElement('link');
            newLink.rel = 'stylesheet';
            newLink.href = href + '?v=' + Date.now();
            document.head.appendChild(newLink);
        }
        
        // 5. Riavvia eventuali script Bootstrap
        if (window.bootstrap) {
            document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
                new bootstrap.Tooltip(el);
            });
        }
    }, []);

    // Mostra toast errori o successi
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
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
            onSuccess: () => {
                // Piccolo delay per permettere al server di processare
                setTimeout(() => {
                    // Scroll to top
                    window.scrollTo(0, 0);
                }, 100);
            }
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
                theme="light"
            />

            {/* Form login */}
            <form
                onSubmit={handleSubmit}
                className="bg-white p-5 rounded-4 shadow-lg w-100"
                style={{ maxWidth: "400px" }}
                autoComplete="off"
            >
                <h2 className="text-center mb-4 fw-bold">
                    <i className="bi bi-shield-lock me-2"></i>
                    Login Admin
                </h2>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label fw-medium">
                        <i className="bi bi-envelope me-1"></i>
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        className={`form-control form-control-lg ${serverErrors?.email ? "is-invalid" : ""}`}
                        value={formData.email}
                        onChange={handleChange}
                        disabled={loading}
                        required
                        placeholder="admin@example.com"
                    />
                    {serverErrors?.email && (
                        <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {serverErrors.email}
                        </div>
                    )}
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="form-label fw-medium">
                        <i className="bi bi-key me-1"></i>
                        Password
                    </label>
                    <div className="input-group input-group-lg">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className={`form-control ${serverErrors?.password ? "is-invalid" : ""}`}
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                            required
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={loading}
                        >
                            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                        </button>
                    </div>
                    {serverErrors?.password && (
                        <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {serverErrors.password}
                        </div>
                    )}
                </div>

                {/* Remember me */}
                <div className="mb-4 form-check">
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
                        <i className="bi bi-check-circle me-1"></i>
                        Ricordami
                    </label>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 d-flex justify-content-center align-items-center py-3"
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
                            Accedi al Pannello
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default LoginAdmin;