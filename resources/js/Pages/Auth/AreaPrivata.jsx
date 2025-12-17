import React, { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const { props } = usePage();
  const user = props.auth?.user;
  const [activeTab, setActiveTab] = useState("profilo");
  const [sidebarOpen, setSidebarOpen] = useState(true); // Modificato: true di default
  const [isHydrated, setIsHydrated] = useState(false);

  // Detection per idratazione client-side
  useEffect(() => {
    setIsHydrated(true);
    // Chiudi sidebar su mobile al caricamento
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  if (!user) {
    return <div className="p-4">Caricamento...</div>;
  }

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    // Chiude sidebar solo su mobile dopo il click
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <div className="user-dashboard">
      {/* Mobile menu button - Solo su mobile dopo idratazione */}
      {isHydrated && isMobile && (
        <button 
          className="mobile-sidebar-toggle" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle menu"
        >
          <span className="toggle-icon">☰</span>
          <span className="toggle-text">Menu</span>
        </button>
      )}

      {/* Sidebar */}
      <aside className={`user-sidebar ${sidebarOpen ? 'sidebar-visible' : ''}`}>
        <div className="sidebar-header">
          <h2>Il Mio Account</h2>
          {isHydrated && isMobile && (
            <button 
              className="close-sidebar-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              ×
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          <button
            className={`sidebar-btn ${activeTab === "profilo" ? "active" : ""}`}
            onClick={() => handleTabClick("profilo")}
          >
            <span className="btn-icon">👤</span>
            <span className="btn-text">Profilo</span>
          </button>
          
          <button
            className={`sidebar-btn ${activeTab === "prenotazioni" ? "active" : ""}`}
            onClick={() => handleTabClick("prenotazioni")}
          >
            <span className="btn-icon">📅</span>
            <span className="btn-text">Prenotazioni</span>
          </button>
          
          <button
            className={`sidebar-btn ${activeTab === "preferiti" ? "active" : ""}`}
            onClick={() => handleTabClick("preferiti")}
          >
            <span className="btn-icon">❤️</span>
            <span className="btn-text">Preferiti</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <Link 
            href="/logout" 
            method="post" 
            as="button" 
            className="logout-btn"
          >
            <span className="logout-icon">🚪</span>
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="user-main-content">
        <div className="content-container">
          {activeTab === "profilo" && (
            <div className="profile-section">
              <h1 className="section-title">Profilo</h1>
              <div className="welcome-box">
                <p className="welcome-message">
                  Benvenuto, <strong>{user.name}</strong>! Qui puoi modificare le tue informazioni personali.
                </p>
                <button className="primary-btn">
                  Modifica Profilo
                </button>
              </div>
            </div>
          )}

          {activeTab === "prenotazioni" && (
            <div className="bookings-section">
              <h1 className="section-title">Prenotazioni</h1>
              {props.prenotazioni?.length > 0 ? (
                <div className="cards-grid">
                  {props.prenotazioni.map((prenotazione, index) => (
                    <div key={index} className="card">
                      <h3>{prenotazione.descrizione}</h3>
                      <p className="card-date">{prenotazione.data}</p>
                      <button className="secondary-btn">
                        Dettagli
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>Non hai prenotazioni al momento.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "preferiti" && (
            <div className="favorites-section">
              <h1 className="section-title">Preferiti</h1>
              {props.preferiti?.length > 0 ? (
                <div className="cards-grid">
                  {props.preferiti.map((item, index) => (
                    <div key={index} className="card">
                      <h3>{item.titolo || item}</h3>
                      <p>{item.descrizione || "Elemento preferito"}</p>
                      <button className="secondary-btn">
                        Rimuovi
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>Non hai ancora aggiunto preferiti.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Mobile overlay */}
      {isHydrated && isMobile && sidebarOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AreaPrivata;