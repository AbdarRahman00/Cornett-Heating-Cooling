'use client';

import React from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        backgroundColor: '#0B132B',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center',
        padding: '20px'
      }}>
        <div style={{
          maxWidth: '500px',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 800,
            color: '#FF5A09',
            marginTop: 0,
            marginBottom: '16px'
          }}>
            Something went wrong!
          </h2>
          <p style={{
            fontSize: '14px',
            color: 'rgba(255, 255, 255, 0.7)',
            lineHeight: 1.6,
            marginBottom: '24px'
          }}>
            Our system encountered an unexpected error. Please try resetting the page, or contact our support team if the issue persists.
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <button
              onClick={() => reset()}
              style={{
                backgroundColor: '#FF5A09',
                border: 'none',
                color: '#FFFFFF',
                padding: '12px 24px',
                fontSize: '14px',
                fontWeight: 700,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#e04f08')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#FF5A09')}
            >
              Reset Page
            </button>
            <a
              href="/"
              style={{
                color: '#06B6D4',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                marginTop: '8px'
              }}
            >
              Back to Home Page
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
