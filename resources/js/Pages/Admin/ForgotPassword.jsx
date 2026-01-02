import React, { useState, useEffect } from "react";
import { router, usePage, Link } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPassword = () => {
    const { props } = usePage();
    const { errors, flash } = props;
    
    const [formData, setFormData] = useState({
        email: ''
    });
    const [loading, setLoading] = useState(false);

    // Mostra messaggi
    useEffect(() => {
        if (flash?.status) {
            toast.info(flash.status);
        }
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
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
        
        router.post('/admin/forgot-password', formData, {
            preserveScroll: true,
            onFinish: () => setLoading(false)
        });
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <ToastContainer position="top-right" autoClose={3000} />
            
            <div className="bg-white p-5 rounded-4 shadow-lg w-100" style={{ maxWidth: '400px' }}>
                <h2 className="text-center mb-4 fw-bold">Recupera Password Admin</h2>
                <p className="text-muted text-center mb-4">
                    Inserisci la tua email amministratore per ricevere il link di reset.
                </p>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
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
                        {loading ? 'Invio in corso...' : 'Invia Link di Reset'}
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

export default ForgotPassword;