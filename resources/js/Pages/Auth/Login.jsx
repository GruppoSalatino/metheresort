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
  const [csrfToken, setCsrfToken] = useState("");

  // Debug iniziale - RISOLVI CSRF
  useEffect(() => {
    console.log("=== DEBUG LOGIN PAGE ===");
    console.log("1. Current URL:", window.location.href);
    
    // 🔴 RISOLVI CSRF: Cerca in diversi posti
    const findCsrfToken = () => {
      // 1. Meta tag
      let token = document.querySelector('meta[name="csrf-token"]')?.content;
      
      // 2. Window object
      if (!token && window.csrfToken) {
        token = window.csrfToken;
      }
      
      // 3. Laravel object
      if (!token && window.Laravel?.csrfToken) {
        token = window.Laravel.csrfToken;
      }
      
      // 4. Cookies
      if (!token) {
        const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
        if (match) {
          token = decodeURIComponent(match[1]);
        }
      }
      
      // 5. Se ancora nulla, crea un meta tag
      if (!token) {
        console.warn("⚠️  CSRF non trovato, creo token placeholder");
        token = "csrf-placeholder-" + Date.now();
        const meta = document.createElement('meta');
        meta.name = 'csrf-token';
        meta.content = token;
        document.head.appendChild(meta);
      }
      
      console.log("🔐 CSRF Token trovato:", token.substring(0, 20) + "...");
      setCsrfToken(token);
      
      // Imposta header globali
      if (window.axios) {
        window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token;
      }
      
      return token;
    };
    
    const token = findCsrfToken();
    
    console.log("2. CSRF Token:", token ? "✅ Trovato" : "❌ Mancante");
    console.log("3. Cookies:", document.cookie ? "✅ Presenti" : "❌ Assenti");
    
    // Carica dati Inertia in modo sicuro
    try {
      const script = document.querySelector('script[data-page]');
      if (script && script.dataset.page) {
        const data = JSON.parse(script.dataset.page);
        console.log("📄 Inertia Page Data caricata");
        
        if (data.props && data.props.errors) {
          console.log("⚠️  Errors:", data.props.errors);
          setErrors(data.props.errors);
        }
      }
    } catch (error) {
      console.log("ℹ️  No Inertia page data");
    }
    
    // Debug completo
    if (window.debugCSRF) {
      window.debugCSRF();
    }
    
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!csrfToken) {
      alert("❌ Errore CSRF Token! Ricarica la pagina.");
      window.location.reload();
      return;
    }
    
    console.log("📤 [CLIENT] Invio login con CSRF:", csrfToken.substring(0, 20) + "...");

    // 🔴 INVIO CON CSRF HEADER ESPLICITO
    Inertia.post("/login", { 
      email, 
      password,
      _token: csrfToken // Aggiungi token nel body per sicurezza
    }, {
      headers: {
        'X-CSRF-TOKEN': csrfToken,
        'X-Requested-With': 'XMLHttpRequest'
      },
      onStart: () => {
        console.log("🔄 Richiesta iniziata...");
      },
      onSuccess: (page) => {
        console.log("✅ Login SUCCESS!");
        console.log("Props:", page.props);
        
        if (page.props.errors) {
          setErrors(page.props.errors);
          return;
        }
        
        // 🔴 REDIRECT MANUALE se necessario
        setTimeout(() => {
          if (window.location.pathname.includes('/login')) {
            console.log("⚠️  Ancora su login, forzo redirect...");
            
            if (page.props.auth?.user?.is_admin) {
              console.log("👑 Redirect admin a /admin");
              window.location.href = '/admin';
            } else {
              console.log("👤 Redirect user a /");
              window.location.href = '/';
            }
          }
        }, 500);
      },
      onError: (errors) => {
        console.log("❌ Login ERROR:", errors);
        setErrors(errors);
        
        // Se errore 419 (CSRF), ricarica
        if (errors.response?.status === 419) {
          alert("Sessione scaduta. Ricarica la pagina.");
          window.location.reload();
        }
      }
    });
  };

  return (
    <div className="container mt-5">
      <h2>Accedi</h2>
      
      {/* CSRF Warning */}
      {!csrfToken && (
        <div className="alert alert-warning">
          <strong>Attenzione:</strong> Problema di sicurezza rilevato. 
          <button className="btn btn-sm btn-outline-dark ms-2" onClick={() => window.location.reload()}>
            Ricarica pagina
          </button>
        </div>
      )}
      
      {/* Errori */}
      {errors.email && (
        <div className="alert alert-danger">
          <strong>Errore:</strong> {errors.email}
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
        <button 
          type="submit" 
          className="btn btn-primary w-100"
          disabled={!csrfToken}
        >
          {csrfToken ? "Accedi" : "Caricamento..."}
        </button>
      </form>

      {/* Debug Panel */}
      <div className="mt-4 p-3 bg-light border rounded">
        <small className="text-muted">
          <strong>Debug Tools:</strong><br />
          CSRF: {csrfToken ? "✅ OK" : "❌ Missing"}<br />
          <button 
            className="btn btn-sm btn-outline-secondary mt-2 me-2"
            onClick={window.debugCSRF}
          >
            Debug CSRF
          </button>
          <button 
            className="btn btn-sm btn-outline-secondary mt-2"
            onClick={window.debugAuth}
          >
            Debug Auth
          </button>
          <button 
            className="btn btn-sm btn-outline-warning mt-2 ms-2"
            onClick={() => window.location.href = '/admin'}
          >
            Vai a /admin
          </button>
        </small>
      </div>
    </div>
  );
};

export default Login;