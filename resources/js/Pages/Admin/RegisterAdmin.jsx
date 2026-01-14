import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RegisterAdmin = () => {
    const { props } = usePage();
    const { isFirstAdmin = false, flash, errors: serverErrors } = props;

    // Stato del form
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        is_active: true,
        role: "admin"
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState({
        score: 0,
        message: "",
        color: "text-muted"
    });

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
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
        if (flash?.info) {
            toast.info(flash.info);
        }
    }, [flash]);

    // Calcola forza password
    useEffect(() => {
        if (!formData.password) {
            setPasswordStrength({
                score: 0,
                message: "",
                color: "text-muted"
            });
            return;
        }

        let score = 0;
        if (formData.password.length >= 8) score += 1;
        if (/[A-Z]/.test(formData.password)) score += 1;
        if (/[a-z]/.test(formData.password)) score += 1;
        if (/\d/.test(formData.password)) score += 1;
        if (/[^A-Za-z0-9]/.test(formData.password)) score += 1;

        switch(score) {
            case 0:
            case 1:
                setPasswordStrength({ score, message: "Molto debole", color: "text-danger" });
                break;
            case 2:
                setPasswordStrength({ score, message: "Debole", color: "text-warning" });
                break;
            case 3:
                setPasswordStrength({ score, message: "Media", color: "text-info" });
                break;
            case 4:
                setPasswordStrength({ score, message: "Forte", color: "text-primary" });
                break;
            case 5:
                setPasswordStrength({ score, message: "Molto forte", color: "text-success" });
                break;
            default:
                setPasswordStrength({ score, message: "", color: "text-muted" });
        }
    }, [formData.password]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validazione client-side
        const errors = [];
        if (!formData.name.trim()) errors.push("Il nome è obbligatorio");
        if (!formData.email.trim()) errors.push("L'email è obbligatoria");
        if (!formData.password) errors.push("La password è obbligatoria");
        if (formData.password !== formData.password_confirmation) errors.push("Le password non corrispondono");
        
        if (errors.length > 0) {
            errors.forEach(error => toast.error(error));
            return;
        }

        setLoading(true);
        
        router.post("/admin/register-admin", formData, {
            onStart: () => setLoading(true),
            onFinish: () => setLoading(false),
            preserveScroll: true,
            preserveState: true,
        });
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <ToastContainer position="top-right" autoClose={3000} />
            
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-lg w-100" style={{ maxWidth: "800px" }}>
                {/* Header */}
                <div className="text-center mb-4 mb-md-5">
                    <div className="mb-3">
                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center p-4">
                            <i className="bi bi-shield-check text-primary fs-1"></i>
                        </div>
                    </div>
                    <h1 className="fw-bold mb-2 fs-2">Registrazione Amministratore</h1>
                    <p className="text-muted mb-3">
                        {isFirstAdmin 
                            ? "Crea il primo account amministratore per il sistema" 
                            : "Aggiungi un nuovo amministratore al sistema"}
                    </p>
                    {isFirstAdmin && (
                        <div className="alert alert-info">
                            <i className="bi bi-info-circle me-2"></i>
                            Questa operazione creerà il Super Admin con tutti i permessi
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="row g-3 g-md-4">
                        {/* Nome - Occupa tutta la riga */}
                        <div className="col-12">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="bi bi-person me-1"></i>
                                    Nome completo <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-person-fill"></i>
                                    </span>
                                    <input
                                        type="text"
                                        name="name"
                                        className={`form-control ${serverErrors?.name ? "is-invalid" : ""}`}
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={loading}
                                        placeholder="Nome Admin"
                                        required
                                    />
                                </div>
                                {serverErrors?.name && (
                                    <div className="invalid-feedback d-block">{serverErrors.name}</div>
                                )}
                            </div>
                        </div>

                        {/* Email - Occupa tutta la riga */}
                        <div className="col-12">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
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
                                        className={`form-control ${serverErrors?.email ? "is-invalid" : ""}`}
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={loading}
                                        placeholder="admin@example.com"
                                        required
                                    />
                                </div>
                                {serverErrors?.email && (
                                    <div className="invalid-feedback d-block">{serverErrors.email}</div>
                                )}
                            </div>
                        </div>

                        {/* Password e Conferma Password - 2 colonne su desktop */}
                        <div className="col-12 col-md-6">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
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
                                        className={`form-control ${serverErrors?.password ? "is-invalid" : ""}`}
                                        value={formData.password}
                                        onChange={handleChange}
                                        disabled={loading}
                                        placeholder="Minimo 8 caratteri"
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
                                {serverErrors?.password && (
                                    <div className="invalid-feedback d-block">{serverErrors.password}</div>
                                )}
                                
                                {/* Forza password */}
                                {formData.password && (
                                    <div className="mt-2">
                                        <div className="d-flex justify-content-between align-items-center mb-1">
                                            <small className={passwordStrength.color}>
                                                Forza: {passwordStrength.message}
                                            </small>
                                            <small>{passwordStrength.score}/5</small>
                                        </div>
                                        <div className="progress" style={{ height: "5px" }}>
                                            <div 
                                                className={`progress-bar ${
                                                    passwordStrength.score <= 1 ? "bg-danger" :
                                                    passwordStrength.score === 2 ? "bg-warning" :
                                                    passwordStrength.score === 3 ? "bg-info" :
                                                    passwordStrength.score === 4 ? "bg-primary" : "bg-success"
                                                }`}
                                                style={{ width: `${passwordStrength.score * 20}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-12 col-md-6">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="bi bi-key-fill me-1"></i>
                                    Conferma Password <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-key-fill"></i>
                                    </span>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="password_confirmation"
                                        className={`form-control ${serverErrors?.password_confirmation ? "is-invalid" : ""}`}
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                        disabled={loading}
                                        placeholder="Ripeti la password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="btn btn-outline-secondary"
                                        tabIndex={-1}
                                        disabled={loading}
                                    >
                                        <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>
                                </div>
                                {serverErrors?.password_confirmation && (
                                    <div className="invalid-feedback d-block">{serverErrors.password_confirmation}</div>
                                )}
                                
                                {/* Verifica corrispondenza */}
                                {formData.password && formData.password_confirmation && (
                                    <div className="mt-2">
                                        {formData.password === formData.password_confirmation ? (
                                            <small className="text-success">
                                                <i className="bi bi-check-circle me-1"></i>
                                                Le password corrispondono
                                            </small>
                                        ) : (
                                            <small className="text-danger">
                                                <i className="bi bi-exclamation-circle me-1"></i>
                                                Le password non corrispondono
                                            </small>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stato e Ruolo - 2 colonne su desktop */}
                        <div className="col-12 col-md-6">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="bi bi-toggle-on me-1"></i>
                                    Stato Account
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-power"></i>
                                    </span>
                                    <select
                                        name="is_active"
                                        className="form-select"
                                        value={formData.is_active}
                                        onChange={handleChange}
                                        disabled={loading}
                                    >
                                        <option value={true}>Attivo</option>
                                        <option value={false}>Non attivo</option>
                                    </select>
                                </div>
                                <small className="text-muted">
                                    Un account non attivo non può accedere al sistema
                                </small>
                            </div>
                        </div>

                        <div className="col-12 col-md-6">
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="bi bi-person-badge me-1"></i>
                                    Ruolo
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-shield"></i>
                                    </span>
                                    <select
                                        name="role"
                                        className="form-select"
                                        value={formData.role}
                                        onChange={handleChange}
                                        disabled={loading || isFirstAdmin}
                                    >
                                        <option value="admin">Amministratore</option>
                                        <option value="super_admin">Super Amministratore</option>
                                    </select>
                                </div>
                                <small className="text-muted">
                                    {isFirstAdmin 
                                        ? "Il primo admin sarà automaticamente Super Admin"
                                        : "Il Super Admin ha tutti i permessi"}
                                </small>
                            </div>
                        </div>
                    </div>

                    {/* Bottoni */}
                    <div className="d-grid gap-3 mt-4 mt-md-5">
                        <button
                            type="submit"
                            className="btn btn-primary py-3"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                    Registrazione in corso...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-shield-check me-2"></i>
                                    {isFirstAdmin ? 'Crea Primo Amministratore' : 'Registra Amministratore'}
                                </>
                            )}
                        </button>
                        
                        <small className="text-center text-muted">
                            <i className="bi bi-exclamation-triangle me-1"></i>
                            {isFirstAdmin 
                                ? "Questo account sarà il Super Admin con tutti i permessi"
                                : "Assicurati di concedere i permessi appropriati al nuovo amministratore"}
                        </small>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterAdmin;