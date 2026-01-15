import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/AdminAuth.css";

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
    const [validationErrors, setValidationErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState({
        level: "none",
        strength: 0,
        class: "weak",
        message: ""
    });
    const [passwordRules, setPasswordRules] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        special: false
    });

    useEffect(() => {
        console.log("Flash messages ricevuti:", flash);
        
        if (flash?.success) {
            toast.success(flash.success, { 
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            
            // Se c'è un successo, reindirizza alla dashboard immediatamente
            // Il login dovrebbe essere già avvenuto nel backend
            console.log("Registrazione successo, reindirizzamento in corso...");
            setTimeout(() => {
                window.location.href = '/admin/dashboard'; // Usa redirect diretto
            }, 1000);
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

    // Effetto per gli errori del server (errors)
    useEffect(() => {
        if (serverErrors && Object.keys(serverErrors).length > 0) {
            console.log("Errori dal server:", serverErrors);
            
            // Se c'è un errore generico dal backend
            if (serverErrors.message || serverErrors.error) {
                toast.error(serverErrors.message || serverErrors.error, {
                    position: "top-right",
                    autoClose: 5000,
                });
            }
        }
    }, [serverErrors]);

    // Calcola forza password e regole
    useEffect(() => {
        if (!formData.password) {
            setPasswordStrength({
                level: "none",
                strength: 0,
                class: "weak",
                message: ""
            });
            setPasswordRules({
                length: false,
                uppercase: false,
                lowercase: false,
                number: false,
                special: false
            });
            return;
        }

        // Calcola regole
        const rules = {
            length: formData.password.length >= 8,
            uppercase: /[A-Z]/.test(formData.password),
            lowercase: /[a-z]/.test(formData.password),
            number: /\d/.test(formData.password),
            special: /[^A-Za-z0-9]/.test(formData.password)
        };
        
        setPasswordRules(rules);

        // Calcola punteggio
        const score = Object.values(rules).filter(Boolean).length;
        
        // Determina livello
        let level, strengthClass, message;
        if (score === 0) {
            level = "none";
            strengthClass = "weak";
            message = "";
        } else if (score <= 2) {
            level = "weak";
            strengthClass = "weak";
            message = "Debole";
        } else if (score <= 4) {
            level = "medium";
            strengthClass = "medium";
            message = "Media";
        } else {
            level = "strong";
            strengthClass = "strong";
            message = "Forte";
        }

        setPasswordStrength({
            level,
            strength: score * 20,
            class: strengthClass,
            message
        });
    }, [formData.password]);

    const validateForm = () => {
        const errors = {};
        
        // Nome completo
        if (!formData.name.trim()) {
            errors.name = "Nome completo obbligatorio";
        } else if (formData.name.trim().length < 2) {
            errors.name = "Minimo 2 caratteri";
        }
        
        // Email
        if (!formData.email.trim()) {
            errors.email = "Email obbligatoria";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Email non valida";
        }
        
        // Password
        if (!formData.password) {
            errors.password = "Password obbligatoria";
        } else if (formData.password.length < 8) {
            errors.password = "Minimo 8 caratteri";
        } else {
            // Verifica se tutte le regole sono rispettate
            const allRulesValid = Object.values(passwordRules).every(rule => rule);
            if (!allRulesValid) {
                errors.password = "La password non soddisfa tutti i requisiti";
            }
        }
        
        // Conferma Password
        if (!formData.password_confirmation) {
            errors.password_confirmation = "Conferma password";
        } else if (formData.password !== formData.password_confirmation) {
            errors.password_confirmation = "Password diverse";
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
        
        // Pulisci errore per questo campo
        if (validationErrors[name]) {
            setValidationErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);

        router.post('/admin/register-admin', formData, {
            onFinish: () => setLoading(false),
        });
    };


    return (
        <div className="auth-container">
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss={false}
                draggable={false}
                pauseOnHover={false}
            />
            
            <div className="auth-card register">
                <div className="auth-header">
                    <div className="auth-icon">
                        <i className="bi bi-person-plus"></i>
                    </div>
                    <h2>Nuovo Admin</h2>
                    <p>Crea un account amministratore</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Nome Completo e Email */}
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">
                                Nome Completo <span className="required">*</span>
                            </label>
                            <div className="input-wrapper has-icon">
                                <i className="bi bi-person"></i>
                                <input
                                    type="text"
                                    name="name"
                                    className={`form-input ${(validationErrors.name || serverErrors?.name) ? "is-invalid" : ""}`}
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Nome e Cognome"
                                    required
                                />
                            </div>
                            {(validationErrors.name || serverErrors?.name) && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.name || serverErrors?.name}
                                </div>
                            )}
                        </div>
                        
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
                                    placeholder="email@dominio.com"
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
                    </div>

                    {/* Password e Conferma Password affiancate */}
                    <div className="form-grid">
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
                                    placeholder="Crea password sicura"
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
                            
                            {/* Forza password */}
                            {formData.password && (
                                <div className="password-strength">
                                    <div className="strength-bar">
                                        <div 
                                            className={`strength-fill ${passwordStrength.class}`}
                                            style={{ width: `${passwordStrength.strength}%` }}
                                        ></div>
                                    </div>
                                    <div className="strength-text">
                                        <span>Sicurezza</span>
                                        <span className={passwordStrength.class}>{passwordStrength.message}</span>
                                    </div>
                                </div>
                            )}
                            
                            {(validationErrors.password || serverErrors?.password) && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.password || serverErrors?.password}
                                </div>
                            )}
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">
                                Conferma Password <span className="required">*</span>
                            </label>
                            <div className="input-wrapper has-icon has-suffix">
                                <i className="bi bi-key-fill"></i>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="password_confirmation"
                                    className={`form-input ${(validationErrors.password_confirmation || serverErrors?.password_confirmation) ? "is-invalid" : ""}`}
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Ripeti la password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="password-toggle"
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
                                            ? "Password uguali" 
                                            : "Password diverse"}
                                    </span>
                                </div>
                            )}
                            
                            {(validationErrors.password_confirmation || serverErrors?.password_confirmation) && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.password_confirmation || serverErrors?.password_confirmation}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Regole password (full width sotto le password) */}
                    {formData.password && (
                        <div className="form-group full-width">
                            <div className="password-rules">
                                <div className={`password-rule ${passwordRules.length ? 'valid' : 'invalid'}`}>
                                    <i className={`bi ${passwordRules.length ? 'bi-check' : 'bi-x'}`}></i>
                                    <span>Almeno 8 caratteri</span>
                                </div>
                                <div className={`password-rule ${passwordRules.uppercase ? 'valid' : 'invalid'}`}>
                                    <i className={`bi ${passwordRules.uppercase ? 'bi-check' : 'bi-x'}`}></i>
                                    <span>Una lettera maiuscola</span>
                                </div>
                                <div className={`password-rule ${passwordRules.lowercase ? 'valid' : 'invalid'}`}>
                                    <i className={`bi ${passwordRules.lowercase ? 'bi-check' : 'bi-x'}`}></i>
                                    <span>Una lettera minuscola</span>
                                </div>
                                <div className={`password-rule ${passwordRules.number ? 'valid' : 'invalid'}`}>
                                    <i className={`bi ${passwordRules.number ? 'bi-check' : 'bi-x'}`}></i>
                                    <span>Un numero</span>
                                </div>
                                <div className={`password-rule ${passwordRules.special ? 'valid' : 'invalid'}`}>
                                    <i className={`bi ${passwordRules.special ? 'bi-check' : 'bi-x'}`}></i>
                                    <span>Un carattere speciale</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="btn-submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="spinner"></div>
                                Registrazione...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-person-plus"></i>
                                Registrati
                            </>
                        )}
                    </button>

                    {/* Link a login */}
                    <div className="auth-links">
                        <p>Hai già un account?</p>
                        <a href="/admin/login-admin" className="btn-link">
                            <i className="bi bi-box-arrow-in-right"></i>
                            Vai al Login
                        </a>
                    </div>

                    {/* Note */}
                    <div className="alert">
                        <i className="bi bi-info-circle"></i>
                        <p>Dopo la registrazione sarai automaticamente loggato e reindirizzato alla dashboard</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterAdmin;