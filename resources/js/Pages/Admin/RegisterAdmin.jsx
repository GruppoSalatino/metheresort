import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/AdminAuth.css";

const RegisterAdmin = () => {
    const { props } = usePage();
    const { flash, errors: serverErrors } = props;

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: ""
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState({
        score: 0,
        message: "",
        color: "text-muted",
        progressColor: "bg-secondary"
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
            toast.success(flash.success, {
                position: "top-right",
                autoClose: 3000,
            });
        }
        if (flash?.error) {
            toast.error(flash.error, {
                position: "top-right",
                autoClose: 5000,
            });
        }
    }, [flash]);

    // Calcola forza password
    useEffect(() => {
        if (!formData.password) {
            setPasswordStrength({
                score: 0,
                message: "",
                color: "text-muted",
                progressColor: "bg-secondary"
            });
            return;
        }

        let score = 0;
        const messages = [];
        
        // Lunghezza minima
        if (formData.password.length >= 8) score += 1;
        else messages.push("almeno 8 caratteri");
        
        // Lettere maiuscole
        if (/[A-Z]/.test(formData.password)) score += 1;
        else messages.push("una lettera maiuscola");
        
        // Lettere minuscole
        if (/[a-z]/.test(formData.password)) score += 1;
        else messages.push("una lettera minuscola");
        
        // Numeri
        if (/\d/.test(formData.password)) score += 1;
        else messages.push("un numero");
        
        // Caratteri speciali
        if (/[^A-Za-z0-9]/.test(formData.password)) score += 1;
        else messages.push("un carattere speciale");

        let message = "";
        let color = "text-muted";
        let progressColor = "bg-secondary";

        switch(score) {
            case 0:
            case 1:
                message = "Molto debole";
                color = "text-danger";
                progressColor = "bg-danger";
                break;
            case 2:
                message = "Debole";
                color = "text-warning";
                progressColor = "bg-warning";
                break;
            case 3:
                message = "Media";
                color = "text-info";
                progressColor = "bg-info";
                break;
            case 4:
                message = "Forte";
                color = "text-primary";
                progressColor = "bg-primary";
                break;
            case 5:
                message = "Molto forte";
                color = "text-success";
                progressColor = "bg-success";
                break;
        }

        // Aggiungi suggerimenti se ci sono
        if (messages.length > 0 && score < 5) {
            message += ` (aggiungi ${messages.join(", ")})`;
        }

        setPasswordStrength({ score, message, color, progressColor });
    }, [formData.password]);

    // Validazione client-side
    const validateForm = () => {
        const errors = {};
        
        // Nome validation
        if (!formData.first_name.trim()) {
            errors.first_name = "Il nome è obbligatorio";
        } else if (formData.first_name.trim().length < 2) {
            errors.first_name = "Il nome deve avere almeno 2 caratteri";
        }
        
        // Cognome validation
        if (!formData.last_name.trim()) {
            errors.last_name = "Il cognome è obbligatorio";
        } else if (formData.last_name.trim().length < 2) {
            errors.last_name = "Il cognome deve avere almeno 2 caratteri";
        }
        
        // Email validation
        if (!formData.email.trim()) {
            errors.email = "L'email è obbligatoria";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Inserisci un'email valida";
        }
        
        // Telefono validation (opzionale)
        if (formData.phone && !/^[\d\s\-\+\(\)]{8,15}$/.test(formData.phone)) {
            errors.phone = "Inserisci un numero di telefono valido";
        }
        
        // Password validation
        if (!formData.password) {
            errors.password = "La password è obbligatoria";
        } else if (formData.password.length < 8) {
            errors.password = "La password deve avere almeno 8 caratteri";
        } else if (passwordStrength.score < 2) {
            errors.password = "La password è troppo debole";
        }
        
        // Confirm password validation
        if (!formData.password_confirmation) {
            errors.password_confirmation = "Conferma la password";
        } else if (formData.password !== formData.password_confirmation) {
            errors.password_confirmation = "Le password non corrispondono";
        }
        
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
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
        
        router.post("/admin/register-admin", formData, {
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
        <div className="admin-auth-container">
            <div className="decorative-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
                <div className="shape shape-4"></div>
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
            
            <div className="auth-card register">
                <div className="auth-header">
                    <div className="auth-icon">
                        <i className="bi bi-person-plus"></i>
                    </div>
                    <h2>Registrazione Admin</h2>
                    <p>Crea un nuovo account amministratore</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Riga 1: Nome e Cognome */}
                    <div className="form-grid">
                        {/* Nome */}
                        <div className="form-group">
                            <label className="form-label">
                                <i className="bi bi-person me-1"></i>
                                Nome <span className="required">*</span>
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    name="first_name"
                                    className={`form-control ${(validationErrors.first_name || serverErrors?.first_name) ? "is-invalid" : ""}`}
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Mario"
                                    required
                                />
                            </div>
                            {(validationErrors.first_name || serverErrors?.first_name) && (
                                <div className="invalid-feedback">
                                    <i className="bi bi-exclamation-circle me-1"></i>
                                    {validationErrors.first_name || serverErrors?.first_name}
                                </div>
                            )}
                        </div>

                        {/* Cognome */}
                        <div className="form-group">
                            <label className="form-label">
                                <i className="bi bi-person me-1"></i>
                                Cognome <span className="required">*</span>
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    name="last_name"
                                    className={`form-control ${(validationErrors.last_name || serverErrors?.last_name) ? "is-invalid" : ""}`}
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Rossi"
                                    required
                                />
                            </div>
                            {(validationErrors.last_name || serverErrors?.last_name) && (
                                <div className="invalid-feedback">
                                    <i className="bi bi-exclamation-circle me-1"></i>
                                    {validationErrors.last_name || serverErrors?.last_name}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Riga 2: Email e Telefono */}
                    <div className="form-grid">
                        {/* Email */}
                        <div className="form-group">
                            <label className="form-label">
                                <i className="bi bi-envelope me-1"></i>
                                Email <span className="required">*</span>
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

                        {/* Telefono */}
                        <div className="form-group">
                            <label className="form-label">
                                <i className="bi bi-phone me-1"></i>
                                Telefono <small className="text-muted">(opzionale)</small>
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-phone-fill"></i>
                                </span>
                                <input
                                    type="tel"
                                    name="phone"
                                    className={`form-control ${validationErrors.phone ? "is-invalid" : ""}`}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="+39 123 456 7890"
                                />
                            </div>
                            {validationErrors.phone && (
                                <div className="invalid-feedback">
                                    <i className="bi bi-exclamation-circle me-1"></i>
                                    {validationErrors.phone}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Password - Full Width */}
                    <div className="form-group full-width">
                        <label className="form-label">
                            <i className="bi bi-key me-1"></i>
                            Password <span className="required">*</span>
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
                                placeholder="Almeno 8 caratteri con maiuscole, minuscole, numeri e simboli"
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
                        
                        {/* Forza password */}
                        {formData.password && (
                            <div className="password-strength">
                                <div className="strength-header">
                                    <small className={passwordStrength.color}>
                                        <i className="bi bi-shield me-1"></i>
                                        Forza: {passwordStrength.message}
                                    </small>
                                    <small className="text-muted">{passwordStrength.score}/5</small>
                                </div>
                                <div className="progress">
                                    <div 
                                        className={`progress-bar ${passwordStrength.progressColor}`}
                                        style={{ width: `${passwordStrength.score * 20}%` }}
                                        role="progressbar"
                                    ></div>
                                </div>
                                <small className="text-muted mt-2 d-block">
                                    <i className="bi bi-info-circle me-1"></i>
                                    Sicurezza password: maiuscole, minuscole, numeri e caratteri speciali
                                </small>
                            </div>
                        )}
                        
                        {(validationErrors.password || serverErrors?.password) && (
                            <div className="invalid-feedback">
                                <i className="bi bi-exclamation-circle me-1"></i>
                                {validationErrors.password || serverErrors?.password}
                            </div>
                        )}
                    </div>

                    {/* Conferma Password - Full Width */}
                    <div className="form-group full-width">
                        <label className="form-label">
                            <i className="bi bi-key-fill me-1"></i>
                            Conferma Password <span className="required">*</span>
                        </label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-key-fill"></i>
                            </span>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="password_confirmation"
                                className={`form-control ${(validationErrors.password_confirmation || serverErrors?.password_confirmation) ? "is-invalid" : ""}`}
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
                        
                        {/* Verifica corrispondenza */}
                        {formData.password && formData.password_confirmation && (
                            <div className={`password-match ${formData.password === formData.password_confirmation ? 'match' : 'no-match'}`}>
                                <i className={`bi ${formData.password === formData.password_confirmation ? 'bi-check-circle' : 'bi-exclamation-circle'}`}></i>
                                <span>
                                    {formData.password === formData.password_confirmation 
                                        ? "Le password corrispondono" 
                                        : "Le password non corrispondono"}
                                </span>
                            </div>
                        )}
                        
                        {(validationErrors.password_confirmation || serverErrors?.password_confirmation) && (
                            <div className="invalid-feedback">
                                <i className="bi bi-exclamation-circle me-1"></i>
                                {validationErrors.password_confirmation || serverErrors?.password_confirmation}
                            </div>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="btn btn-submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Registrazione in corso...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-person-plus me-2"></i>
                                Registrati come Admin
                            </>
                        )}
                    </button>

                    {/* Link a login */}
                    <div className="auth-links">
                        <p className="text-muted mb-2">Hai già un account?</p>
                        <a href="/admin/login-admin" className="btn-link">
                            <i className="bi bi-box-arrow-in-right me-1"></i>
                            Vai al Login
                        </a>
                    </div>

                    {/* Note */}
                    <div className="alert-info">
                        <i className="bi bi-info-circle"></i>
                        <small>
                            Dopo la registrazione, verrai automaticamente loggato e reindirizzato alla dashboard di amministrazione. 
                            Riceverai una email di conferma all'indirizzo fornito.
                        </small>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterAdmin;