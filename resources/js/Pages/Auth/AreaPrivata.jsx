import React, { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const { props } = usePage();
  const user = props.auth?.user;
  const [activeTab, setActiveTab] = useState("profilo");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Rileva se siamo su mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Se i dati utente non sono ancora caricati
  if (!user) {
    return <div className="p-4">Caricamento...</div>;
  }

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="user-dashboard-container">
      {/* Overlay per mobile */}
      {isMobile && sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''} ${!isMobile ? 'desktop-open' : ''}`}>
        <div className="sidebar-header">
          <h4>Il Mio Account</h4>
          {isMobile && (
            <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
              &times;
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li>
              <button
                className={`sidebar-link ${activeTab === "profilo" ? "active" : ""}`}
                onClick={() => handleTabClick("profilo")}
              >
                <span className="link-icon">👤</span>
                <span className="link-text">Profilo</span>
              </button>
            </li>
            <li>
              <button
                className={`sidebar-link ${activeTab === "prenotazioni" ? "active" : ""}`}
                onClick={() => handleTabClick("prenotazioni")}
              >
                <span className="link-icon">📅</span>
                <span className="link-text">Prenotazioni</span>
              </button>
            </li>
            <li>
              <button
                className={`sidebar-link ${activeTab === "preferiti" ? "active" : ""}`}
                onClick={() => handleTabClick("preferiti")}
              >
                <span className="link-icon">❤️</span>
                <span className="link-text">Preferiti</span>
              </button>
            </li>
          </ul>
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

      {/* Contenuto principale */}
      <main className="main-content">
        {/* Bottone toggle per mobile */}
        {isMobile && (
          <button className="mobile-menu-toggle" onClick={toggleSidebar}>
            <span>☰</span>
            <span>Menu</span>
          </button>
        )}

        {/* Contenuto delle tab */}
        <div className="content-wrapper">
          {activeTab === "profilo" && (
            <div className="tab-pane active">
              <h1 className="page-title">Profilo</h1>
              <div className="welcome-card">
                <p className="welcome-text">
                  Benvenuto, <strong>{user.name}</strong>! Qui puoi modificare le tue informazioni personali.
                </p>
                <button className="btn-edit-profile">
                  Modifica Profilo
                </button>
              </div>
            </div>
          )}

          {activeTab === "prenotazioni" && (
            <div className="tab-pane active">
              <h1 className="page-title">Prenotazioni</h1>
              {props.prenotazioni?.length > 0 ? (
                <div className="cards-container">
                  {props.prenotazioni.map((prenotazione, index) => (
                    <div key={index} className="booking-card">
                      <div className="booking-details">
                        <h3>{prenotazione.descrizione}</h3>
                        <p className="booking-date">{prenotazione.data}</p>
                      </div>
                      <button className="btn-view-details">
                        Dettagli
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-text">Non hai prenotazioni al momento.</p>
                  <button className="btn-explore">
                    Esplora disponibilità
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "preferiti" && (
            <div className="tab-pane active">
              <h1 className="page-title">Preferiti</h1>
              {props.preferiti?.length > 0 ? (
                <div className="cards-container">
                  {props.preferiti.map((item, index) => (
                    <div key={index} className="favorite-card">
                      <div className="favorite-content">
                        <h3>{item.titolo || item}</h3>
                        <p>{item.descrizione || "Elemento preferito"}</p>
                      </div>
                      <button className="btn-remove-favorite">
                        Rimuovi
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-text">Non hai ancora aggiunto preferiti.</p>
                  <button className="btn-explore">
                    Scopri offerte
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AreaPrivata;