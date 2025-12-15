import React from 'react';
import { Head } from '@inertiajs/react';

const AppLayout = ({ children, title }) => {
  // Ottieni il CSRF token da Laravel
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content 
    || window.csrfToken 
    || '';

  // Se non esiste, crealo
  if (!document.querySelector('meta[name="csrf-token"]')) {
    const meta = document.createElement('meta');
    meta.name = 'csrf-token';
    meta.content = csrfToken;
    document.head.appendChild(meta);
  }

  return (
    <>
      <Head>
        <title>{title || 'Methe Resort'}</title>
        {/* 🔴 AGGIUNGI QUESTI META TAG OBBLIGATORI */}
        <meta name="csrf-token" content={csrfToken} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      {children}
    </>
  );
};

export default AppLayout;