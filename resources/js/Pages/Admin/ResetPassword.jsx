import React, { useState, useEffect } from "react";
import { router, usePage, Link } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ResetPassword = ({ token, email }) => {
    const { props } = usePage();
    const { errors, flash } = props;
    
    const [formData, setFormData] = useState({
        token: token,
        email: email || '',
        password: '',
        password_confirmation: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (flash?.error) {
            toast.error(flash.error);
        }
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        
        router.post('/admin/reset-password', formData, {
            preserveScroll: true,
            onFinish: () => setLoading(false)
        });
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <ToastContainer position="top-right" autoClose={3000} />
            
            <div className="bg-white p-5 rounded-4 shadow-lg w-100" style={{ maxWidth: '400px' }}>
                <h2 className="text-center mb-4 fw-bold">Reimposta Password Admin</h2>
                
                <form onSubmit={handleSubmit}>
                    <input type="hidden" name="token" value={formData.token} />
                    
                    <div className="mb-3">
                        <label className="form-label">Email Admin</label>
                        <input
                            type="email"
                            name="email"
                            className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                            required
                        />
                        {errors?.email && (
                            <div className="invalid-feedback">{errors.email}</div>
                        )}
                    </div>
                    
                    <div className="mb-3">
                        <label className="form-label">Nuova Password</label>
                        <div className="position-relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className={`form-control ${errors?.password ? 'is-invalid' : ''}`}
                                value={formData.password}
                                onChange={handleChange}
                                disabled={loading}
                                required
                                minLength="8"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="position-absolute top-50 end-0 translate-middle-y btn btn-sm"
                                style={{ border: "none", background: "transparent" }}
                                tabIndex={-1}
                                disabled={loading}
                            >
                                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                            </button>
                        </div>
                        {errors?.password && (
                            <div className="invalid-feedback">{errors.password}</div>
                        )}
                        <small className="text-muted">Minimo 8 caratteri</small>
                    </div>
                    
                    <div className="mb-4">
                        <label className="form-label">Conferma Password</label>
                        <input
                            type="password"
                            name="password_confirmation"
                            className="form-control"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            disabled={loading}
                            required
                        />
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
                        {loading ? 'Reimpostazione...' : 'Reimposta Password'}
                    </button>
                </form>
                
                <div className="text-center mt-4">
                    <Link href="/admin/login" className="text-decoration-none">
                        <i className="bi bi-arrow-left me-1"></i>
                        Torna al Login Admin
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;