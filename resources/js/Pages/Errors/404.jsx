// File: resources/js/Pages/Errors/404.jsx
import React from 'react';
import { Link } from '@inertiajs/react';

const NotFound = () => {
    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <div className="text-center">
                <h1 className="display-1 fw-bold">404</h1>
                <p className="fs-3">
                    <span className="text-danger">Ops!</span> Pagina non trovata.
                </p>
                <p className="lead">
                    La pagina che stai cercando non esiste.
                </p>
                <Link href="/" className="btn btn-primary">
                    Torna alla Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;