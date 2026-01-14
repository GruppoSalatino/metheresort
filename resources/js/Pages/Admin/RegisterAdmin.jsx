import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RegisterAdmin = () => {
    const { props } = usePage();
    const { flash, errors: serverErrors } = props;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: ""
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Mostra toast
    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validazione client-side
        if (formData.password !== formData.password_confirmation) {
            toast.error("Le password non corrispondono");
            return;
        }
        
        setLoading(true);
        
        router.post("/admin/register-admin", formData, {
            onStart: () => setLoading(true),
            onFinish: () => setLoading(false),
        });
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <ToastContainer />
            
            <div className="bg-white p-5 rounded-4 shadow-lg" style={{ maxWidth: "500px", width: "100%" }}>
                <h2 className="text-center mb-4">Registrazione Admin</h2>

                <form onSubmit={handleSubmit}>
                    {/* Nome */}
                    <div className="mb-3">
                        <label className="form-label">Nome completo</label>
                        <input
                            type="text"
                            name="name"
                            className={`form-control ${serverErrors?.name ? "is-invalid" : ""}`}
                            value={formData.name}
                            onChange={handleChange}
                            disabled={loading}
                            required
                        />
                        {serverErrors?.name && <div className="invalid-feedback">{serverErrors.name}</div>}
                    </div>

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
                                disabled={loading}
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

                    {/* Conferma Password */}
                    <div className="mb-4">
                        <label className="form-label">Conferma Password</label>
                        <div className="input-group">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="password_confirmation"
                                className={`form-control ${serverErrors?.password_confirmation ? "is-invalid" : ""}`}
                                value={formData.password_confirmation}
                                onChange={handleChange}
                                disabled={loading}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="btn btn-outline-secondary"
                            >
                                <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                            </button>
                        </div>
                        {serverErrors?.password_confirmation && <div className="invalid-feedback">{serverErrors.password_confirmation}</div>}
                    </div>

                    {/* Submit */}
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Registrazione in corso...
                            </>
                        ) : 'Registrati'}
                    </button>

                    {/* Link a login */}
                    <div className="text-center mt-3">
                        <p className="text-muted mb-1">Hai già un account?</p>
                        <a href="/admin/login-admin" className="btn btn-link">
                            Vai al Login
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterAdmin;