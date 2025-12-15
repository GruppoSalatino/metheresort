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
import { usePage } from "@inertiajs/inertia-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { errors } = usePage().props;

  // Debug iniziale
  useEffect(() => {
    console.log("=== DEBUG LOGIN PAGE ===");
    console.log("1. CSRF Token:", document.querySelector('meta[name="csrf-token"]')?.content);
    console.log("2. Current URL:", window.location.href);
    console.log("3. Laravel Errors:", errors);
    console.log("4. Cookies:", document.cookie);
    console.log("5. Page props:", usePage().props);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("📤 [CLIENT] Invio richiesta login:", {
      email: email,
      password_length: password.length,
      timestamp: new Date().toISOString()
    });

    Inertia.post("/login", { 
      email, 
      password 
    }, {
      onStart: () => {
        console.log("🔄 [CLIENT] Richiesta iniziata...");
      },
      onSuccess: (page) => {
        console.log("✅ [CLIENT] Login SUCCESS!");
        console.log("   Redirect a:", window.location.href);
        console.log("   Page props:", page.props);
        console.log("   Session status:", page.props.auth?.user ? "Logged in" : "Not logged");
        
        // Controlla se siamo rimasti sulla stessa pagina
        setTimeout(() => {
          console.log("🕐 Dopo 1s, URL attuale:", window.location.href);
          if (window.location.pathname === "/login") {
            console.log("⚠️  ATTENZIONE: Siamo ancora su /login!");
            console.log("   Controlla se c'è un redirect bloccato");
          }
        }, 1000);
      },
      onError: (errors) => {
        console.log("❌ [CLIENT] Login ERROR:", errors);
        console.log("   Error details:", JSON.stringify(errors));
      },
      onFinish: () => {
        console.log("🏁 [CLIENT] Richiesta completata");
      }
    });
  };

  return (
    <div className="container mt-5">
      <h2>Accedi</h2>
      
      {/* Mostra errori se presenti */}
      {errors && errors.email && (
        <div className="alert alert-danger">
          Errore: {errors.email}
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
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Accedi
        </button>
      </form>

      {/* Debug info visibile */}
      <div className="mt-4 p-3 bg-light border rounded">
        <small className="text-muted">
          <strong>Debug Info:</strong><br />
          Path: {window.location.pathname}<br />
          Has CSRF: {document.querySelector('meta[name="csrf-token"]') ? 'Yes' : 'No'}
        </small>
      </div>
    </div>
  );
};

export default Login;