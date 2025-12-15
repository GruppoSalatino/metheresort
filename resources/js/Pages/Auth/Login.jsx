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

import React, { useState, useEffect } from "react";
import { Inertia } from "@inertiajs/inertia";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [pageData, setPageData] = useState(null);

  // Debug iniziale - Carica dati dalla pagina Inertia in modo sicuro
  useEffect(() => {
    console.log("=== DEBUG LOGIN PAGE ===");
    console.log("1. CSRF Token:", document.querySelector('meta[name="csrf-token"]')?.content);
    console.log("2. Current URL:", window.location.href);
    console.log("3. Cookies:", document.cookie);
    
    // 🔴 METODO SICURO per ottenere dati Inertia
    const loadInertiaData = () => {
      try {
        const script = document.querySelector('script[data-page]');
        if (script && script.dataset.page) {
          const data = JSON.parse(script.dataset.page);
          console.log("📄 Inertia Page Data:", data);
          setPageData(data);
          
          // Estrai errori dai props
          if (data.props && data.props.errors) {
            console.log("⚠️  Errors from Inertia props:", data.props.errors);
            setErrors(data.props.errors);
          }
          
          // Debug auth
          if (data.props && data.props.auth) {
            console.log("👤 Auth state:", data.props.auth.user ? "Logged in" : "Not logged");
          }
        } else {
          console.log("ℹ️  No Inertia page data found");
        }
      } catch (error) {
        console.error("❌ Error parsing Inertia data:", error);
      }
    };
    
    loadInertiaData();
    
    // Controlla se ci sono errori nei query params
    const urlParams = new URLSearchParams(window.location.search);
    const errorParam = urlParams.get('error');
    if (errorParam) {
      console.log("4. Error from URL:", errorParam);
      setErrors(prev => ({ ...prev, general: errorParam }));
    }
    
    console.log("5. Page loaded successfully");
    
    // 🔴 DEBUG: Chiama le funzioni di debug da app.jsx
    if (window.debugAuth) {
      window.debugAuth(); // Controlla stato autenticazione
    }
    
    if (window.debugSession) {
      window.debugSession(); // Controlla sessione
    }
    
    // 🔴 DEBUG: Controlla props globali
    if (window.inertiaDebug && window.inertiaDebug.getProps) {
      const props = window.inertiaDebug.getProps();
      console.log("🔍 Global props debug:", props);
    }
    
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("📤 [CLIENT] Invio richiesta login:", {
      email: email,
      password_length: password.length,
      timestamp: new Date().toISOString()
    });

    // 🔴 DEBUG: Chiama debug prima dell'invio
    if (window.debugAuth) {
      console.log("🔄 Pre-login auth check:");
      window.debugAuth();
    }

    Inertia.post("/login", { 
      email, 
      password 
    }, {
      preserveScroll: true,
      preserveState: true,
      onStart: () => {
        console.log("🔄 [CLIENT] Richiesta iniziata...");
        
        // 🔴 DEBUG: Controlla header Inertia
        console.log("📨 Inertia headers:", {
          'X-Inertia': true,
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content
        });
      },
      onSuccess: (page) => {
        console.log("✅ [CLIENT] Login SUCCESS!");
        console.log("   Page component:", page.component);
        console.log("   Page props:", page.props);
        console.log("   Page version:", page.version);
        
        // Se ci sono errori nei props
        if (page.props.errors) {
          console.log("   Errors in props:", page.props.errors);
          setErrors(page.props.errors);
        }
        
        // 🔴 DEBUG: Controlla se siamo admin
        if (page.props.auth?.user) {
          console.log("👤 User logged:", {
            id: page.props.auth.user.id,
            email: page.props.auth.user.email,
            is_admin: page.props.auth.user.is_admin
          });
        }
        
        // 🔴 DEBUG: Controlla immediate redirect
        console.log("📍 Immediate redirect check:", {
          currentPath: window.location.pathname,
          shouldRedirect: page.props.auth?.user?.is_admin ? '/admin' : '/'
        });
        
        // Controlla redirect dopo delay
        setTimeout(() => {
          console.log("🕐 Dopo 1s, URL attuale:", window.location.href);
          console.log("🕐 Dopo 1s, Pathname:", window.location.pathname);
          
          if (window.location.pathname === "/login") {
            console.log("⚠️  ATTENZIONE: Siamo ancora su /login!");
            console.log("   Auth state:", page.props.auth?.user ? "Logged" : "Not logged");
            
            // 🔴 DEBUG FORZATO: Redirect manuale
            if (page.props.auth?.user?.is_admin) {
              console.log("👑 Utente admin, forzo redirect a /admin");
              
              // Prova diversi metodi di redirect
              setTimeout(() => {
                // Metodo 1: Inertia.get
                console.log("🔄 Metodo 1: Inertia.get('/admin')");
                Inertia.get('/admin');
                
                // Metodo 2: Location href (fallback)
                setTimeout(() => {
                  if (window.location.pathname === "/login") {
                    console.log("🔄 Metodo 2: window.location.href = '/admin'");
                    window.location.href = '/admin';
                  }
                }, 500);
              }, 300);
            }
          } else {
            console.log("✅ Redirect avvenuto con successo!");
          }
        }, 1000);
      },
      onError: (errors) => {
        console.log("❌ [CLIENT] Login ERROR:", errors);
        console.log("   Error details:", JSON.stringify(errors));
        setErrors(errors);
        
        // 🔴 DEBUG: Controlla stato dopo errore
        if (window.debugAuth) {
          setTimeout(() => window.debugAuth(), 500);
        }
      },
      onFinish: () => {
        console.log("🏁 [CLIENT] Richiesta completata");
        console.log("   Final URL:", window.location.href);
        
        // 🔴 DEBUG: Controlla finale
        setTimeout(() => {
          if (window.debugSession) {
            window.debugSession();
          }
        }, 300);
      }
    });
  };

  return (
    <div className="container mt-5">
      <h2>Accedi</h2>
      
      {/* 🔴 DEBUG VISIVO */}
      <div className="alert alert-info">
        <strong>Debug Panel</strong>
        <div className="mt-2">
          <small>
            Inertia Data: {pageData ? "Loaded" : "Not loaded"}<br/>
            CSRF Token: {document.querySelector('meta[name="csrf-token"]') ? "✅" : "❌"}<br/>
            Current Path: {window.location.pathname}
          </small>
        </div>
      </div>
      
      {/* Mostra errori se presenti */}
      {errors.email && (
        <div className="alert alert-danger">
          <strong>Errore:</strong> {errors.email}
        </div>
      )}
      
      {errors.general && (
        <div className="alert alert-warning">
          <strong>Nota:</strong> {errors.general}
        </div>
      )}
      
      {errors.password && (
        <div className="alert alert-danger">
          <strong>Errore Password:</strong> {errors.password}
        </div>
      )}

      <form onSubmit={handleSubmit}>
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
        <button type="submit" className="btn btn-primary w-100">
          Accedi
        </button>
      </form>

      {/* Debug info visibile */}
      <div className="mt-4 p-3 bg-light border rounded">
        <small className="text-muted">
          <strong>Debug Tools:</strong><br />
          <button 
            className="btn btn-sm btn-outline-secondary mt-2 me-2"
            onClick={() => window.debugAuth && window.debugAuth()}
          >
            Check Auth
          </button>
          <button 
            className="btn btn-sm btn-outline-secondary mt-2"
            onClick={() => window.debugSession && window.debugSession()}
          >
            Check Session
          </button>
          <button 
            className="btn btn-sm btn-outline-warning mt-2 ms-2"
            onClick={() => {
              console.log("🔄 Forcing manual redirect to /admin");
              Inertia.get('/admin');
            }}
          >
            Force /admin
          </button>
        </small>
      </div>
    </div>
  );
};

export default Login;