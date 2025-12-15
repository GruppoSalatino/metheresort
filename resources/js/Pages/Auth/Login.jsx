// import React, { useState } from "react";
// import { Inertia } from "@inertiajs/inertia";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     Inertia.post("/login", { email, password });
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Accedi</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label className="form-label">Email</label>
//           <input
//             type="email"
//             className="form-control"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <label className="form-label">Password</label>
//           <input
//             type="password"
//             className="form-control"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button type="submit" className="btn btn-primary w-100">
//           Accedi
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useEffect, useCallback } from "react";
import { Inertia } from "@inertiajs/inertia";
import { router } from "@inertiajs/react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [csrfToken, setCsrfToken] = useState("");

  // Inizializza CSRF token
  useEffect(() => {
    console.log("=== LOGIN PAGE INIT ===");
    
    // Trova o crea CSRF token
    const token = document.querySelector('meta[name="csrf-token"]')?.content 
      || window.Laravel?.csrfToken 
      || window.csrfToken;
    
    if (token) {
      console.log("🔐 CSRF Token trovato");
      setCsrfToken(token);
    } else {
      console.warn("⚠️  CSRF Token non trovato");
    }
  }, []);

  // 🔴 FUNZIONE SUBMIT CORRETTA con prevenzione ricaricamento
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation(); // 🔴 IMPORTANTE: Ferma la propagazione
    
    console.log("📤 SUBMIT PREVENUTO - Inertia.post in corso...");
    
    if (!email || !password) {
      setErrors({ general: "Inserisci email e password" });
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    // 🔴 METODO 1: Inertia.post con configurazione corretta
    Inertia.post("/login", {
      email,
      password,
      _token: csrfToken || document.querySelector('meta[name="csrf-token"]')?.content
    }, {
      // 🔴 CONFIGURAZIONE CRITICA per evitare ricaricamento
      preserveState: true,
      preserveScroll: true,
      replace: false,
      only: [],
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-Inertia': true,
        'X-CSRF-TOKEN': csrfToken || document.querySelector('meta[name="csrf-token"]')?.content
      },
      onBefore: () => {
        console.log("🔄 Inertia: Prima della richiesta");
        return true; // Permetti la richiesta
      },
      onStart: () => {
        console.log("🚀 Inertia: Richiesta iniziata");
      },
      onProgress: (progress) => {
        console.log(`📊 Inertia: Progresso ${progress?.percentage || 0}%`);
      },
      onSuccess: (page) => {
        console.log("✅ Inertia: SUCCESSO!", {
          component: page.component,
          props: page.props,
          url: page.url
        });
        
        setIsLoading(false);
        
        // 🔴 CONTROLLA SE SIAMO STATI REDIRECTATI
        setTimeout(() => {
          console.log("🕐 Controllo URL dopo 500ms:", window.location.href);
          console.log("🕐 Pathname attuale:", window.location.pathname);
          
          if (window.location.pathname.includes('/login')) {
            console.log("⚠️  ANCORA SU LOGIN! Forzo redirect...");
            
            // 🔴 REDIRECT MANUALE DI EMERGENZA
            if (page.props?.auth?.user?.is_admin) {
              console.log("👑 Redirect forzato a /admin");
              // Usa Inertia.get per mantenere lo stato Inertia
              Inertia.get('/admin');
              setTimeout(() => {
                if (window.location.pathname.includes('/login')) {
                  console.log("🔄 Fallback a window.location");
                  window.location.href = '/admin';
                }
              }, 300);
            } else {
              console.log("👤 Redirect forzato a /");
              Inertia.get('/');
            }
          }
        }, 500);
      },
      onError: (errors) => {
        console.log("❌ Inertia: ERRORI", errors);
        setErrors(errors);
        setIsLoading(false);
      },
      onCancel: () => {
        console.log("⏹️  Inertia: Richiesta cancellata");
        setIsLoading(false);
      },
      onFinish: () => {
        console.log("🏁 Inertia: Richiesta completata");
        setIsLoading(false);
      }
    });
    
    // 🔴 IMPORTANTE: Ritorna false per prevenire comportamento default
    return false;
  }, [email, password, csrfToken]);

  // 🔴 ALTERNATIVA: Usa router.post direttamente
  const handleSubmitAlternative = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log("🔄 Usando router.post...");
    
    // Usa il router di Inertia direttamente
    router.post('/login', {
      email,
      password
    }, {
      preserveState: true,
      onError: (errors) => setErrors(errors),
      onSuccess: () => {
        console.log("✅ Login riuscito via router");
        // Non fare nulla, Inertia gestirà il redirect
      }
    });
    
    return false;
  }, [email, password]);

  return (
    <div className="container mt-5">
      <h2>Accedi</h2>
      
      {/* Debug Info */}
      <div className="alert alert-info">
        <strong>Debug Mode</strong>
        <div className="mt-2">
          <small>
            Inertia Loaded: {window.Inertia ? "✅" : "❌"}<br/>
            Form Submit: {isLoading ? "⏳ In corso..." : "Pronto"}<br/>
            Errors: {Object.keys(errors).length > 0 ? "Sì" : "No"}
          </small>
        </div>
      </div>
      
      {/* Mostra errori */}
      {errors.email && (
        <div className="alert alert-danger">
          <strong>Errore:</strong> {errors.email}
        </div>
      )}
      
      {errors.general && (
        <div className="alert alert-warning">
          <strong>Attenzione:</strong> {errors.general}
        </div>
      )}

      {/* 🔴 FORM CON PREVENZIONE EXTRA */}
      <form 
        onSubmit={handleSubmit}
        noValidate // Previene validazione HTML che causa ricaricamento
      >
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="admin@site.com"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="admin123"
          />
        </div>
        
        {/* 🔴 DUE BOTTONI DI TEST */}
        <div className="d-grid gap-2">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Accesso in corso...
              </>
            ) : "Accedi (Metodo 1)"}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={handleSubmitAlternative}
            disabled={isLoading}
          >
            Accedi (Metodo Alternativo)
          </button>
        </div>
      </form>

      {/* Debug Tools */}
      <div className="mt-4 p-3 bg-light border rounded">
        <small className="text-muted">
          <strong>Test Tools:</strong><br />
          <button 
            className="btn btn-sm btn-outline-dark mt-2 me-2"
            onClick={() => {
              setEmail('admin@site.com');
              setPassword('admin123');
              console.log("🔧 Credenziali impostate");
            }}
          >
            Auto-fill Admin
          </button>
          <button 
            className="btn btn-sm btn-outline-danger mt-2"
            onClick={() => {
              console.log("🛑 Test submit diretto (senza Inertia)");
              // Test submit normale
              document.querySelector('form').submit();
            }}
          >
            Test Submit Normale
          </button>
          <button 
            className="btn btn-sm btn-outline-info mt-2 ms-2"
            onClick={() => {
              console.log("🔍 Controllo Inertia state:");
              console.log("- Inertia:", window.Inertia);
              console.log("- router:", window.router || 'N/A');
              console.log("- axios:", window.axios?.defaults?.headers);
            }}
          >
            Debug Inertia
          </button>
        </small>
      </div>
    </div>
  );
};

export default Login;