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
        if (flash?.success) {
            toast.success(flash.success, { autoClose: 3000 });
        }
        if (flash?.error) {
            toast.error(flash.error, { autoClose: 5000 });
        }
    }, [flash]);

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
            strength: score * 20, // Converti a percentuale (0-100)
            class: strengthClass,
            message
        });
    }, [formData.password]);

    const validateForm = () => {
        const errors = {};
        
        // Nome
        if (!formData.first_name.trim()) {
            errors.first_name = "Nome obbligatorio";
        } else if (formData.first_name.trim().length < 2) {
            errors.first_name = "Minimo 2 caratteri";
        }
        
        // Cognome
        if (!formData.last_name.trim()) {
            errors.last_name = "Cognome obbligatorio";
        } else if (formData.last_name.trim().length < 2) {
            errors.last_name = "Minimo 2 caratteri";
        }
        
        // Email
        if (!formData.email.trim()) {
            errors.email = "Email obbligatoria";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Email non valida";
        }
        
        // Telefono (opzionale)
        if (formData.phone && !/^[\d\s\-\+\(\)]{8,15}$/.test(formData.phone)) {
            errors.phone = "Telefono non valido";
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
        
        // Log per debugging
        console.log("Validazione form:", {
            errors,
            passwordRules,
            allRulesValid: Object.values(passwordRules).every(rule => rule)
        });
        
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
        
        console.log("Submit avviato", {
            formData,
            passwordRules,
            passwordStrength
        });
        
        // Prima valida il form
        const isValid = validateForm();
        console.log("Form valido?", isValid);
        
        if (!isValid) {
            console.log("Validazione fallita, non invio");
            return;
        }
        
        setLoading(true);
        
        console.log("Invio dati al server...");
        
        router.post("/admin/register-admin", formData, {
            onStart: () => {
                console.log("Richiesta iniziata");
                setLoading(true);
            },
            onFinish: () => {
                console.log("Richiesta completata");
                setLoading(false);
            },
            onSuccess: (page) => {
                console.log("Registrazione successo", page);
                // Se il backend restituisce success, il toast sarà mostrato automaticamente
            },
            onError: (errors) => {
                console.log("Errore dal server:", errors);
                if (errors) {
                    setValidationErrors(errors);
                    // Mostra toast solo se c'è un errore generico
                    if (errors.message || errors.error) {
                        toast.error(errors.message || errors.error || "Errore durante la registrazione");
                    }
                }
            },
            preserveScroll: true,
            preserveState: true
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
            
            <div className="auth-card register">
                <div className="auth-header">
                    <div className="auth-icon">
                        <i className="bi bi-person-plus"></i>
                    </div>
                    <h2>Nuovo Admin</h2>
                    <p>Crea un account amministratore</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Nome e Cognome */}
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">
                                Nome <span className="required">*</span>
                            </label>
                            <div className="input-wrapper has-icon">
                                <i className="bi bi-person"></i>
                                <input
                                    type="text"
                                    name="first_name"
                                    className={`form-input ${(validationErrors.first_name || serverErrors?.first_name) ? "is-invalid" : ""}`}
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Nome"
                                    required
                                />
                            </div>
                            {(validationErrors.first_name || serverErrors?.first_name) && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.first_name || serverErrors?.first_name}
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                Cognome <span className="required">*</span>
                            </label>
                            <div className="input-wrapper has-icon">
                                <i className="bi bi-person"></i>
                                <input
                                    type="text"
                                    name="last_name"
                                    className={`form-input ${(validationErrors.last_name || serverErrors?.last_name) ? "is-invalid" : ""}`}
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Cognome"
                                    required
                                />
                            </div>
                            {(validationErrors.last_name || serverErrors?.last_name) && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.last_name || serverErrors?.last_name}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Email e Telefono */}
                    <div className="form-grid">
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

                        <div className="form-group">
                            <label className="form-label">
                                Telefono
                            </label>
                            <div className="input-wrapper has-icon">
                                <i className="bi bi-phone"></i>
                                <input
                                    type="tel"
                                    name="phone"
                                    className={`form-input ${validationErrors.phone ? "is-invalid" : ""}`}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="+39 123 456789"
                                />
                            </div>
                            {validationErrors.phone && (
                                <div className="error-message">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {validationErrors.phone}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Password */}
                    <div className="form-group full-width">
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
                                placeholder="Crea una password sicura"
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
                                    ></div>
                                </div>
                                <div className="strength-text">
                                    <span>Sicurezza password</span>
                                    <span className={passwordStrength.class}>{passwordStrength.message}</span>
                                </div>
                            </div>
                        )}
                        
                        {/* Regole password */}
                        {formData.password && (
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
                        )}
                        
                        {(validationErrors.password || serverErrors?.password) && (
                            <div className="error-message">
                                <i className="bi bi-exclamation-circle"></i>
                                {validationErrors.password || serverErrors?.password}
                            </div>
                        )}
                    </div>

                    {/* Conferma Password */}
                    <div className="form-group full-width">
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
                        <p>Tutti i campi contrassegnati con * sono obbligatori</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterAdmin;