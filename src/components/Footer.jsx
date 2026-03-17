import React from 'react';
import { Phone, MapPin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#1e3a2f',
      color: 'white',
      padding: '50px 0 20px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Colonne 1: Logo et description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{
                backgroundColor: '#f5ebe0',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1e3a2f',
                fontWeight: 'bold',
                fontSize: '24px'
              }}>
                PK
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>PHYTOS KHALID</span>
            </div>
            <p style={{ color: '#d8f3dc', lineHeight: '1.6' }}>
              Votre partenaire de confiance pour tous vos besoins en matériel agricole et produits phytosanitaires à Tiflet.
            </p>
          </div>

          {/* Colonne 2: Liens rapides */}
          <div>
            <h4 style={{ color: '#d8f3dc', marginBottom: '20px', fontSize: '1.2rem' }}>Liens rapides</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Accueil', 'À propos', 'Produits', 'Contact'].map(item => (
                <li key={item} style={{ marginBottom: '10px' }}>
                  <a href={`#${item.toLowerCase()}`} style={{ color: 'white', textDecoration: 'none' }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3: Contact */}
          <div>
            <h4 style={{ color: '#d8f3dc', marginBottom: '20px', fontSize: '1.2rem' }}>Contact</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
              <Phone size={18} color="#d8f3dc" />
              <span>+212 668-950969</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
              <MapPin size={18} color="#d8f3dc" />
              <span>Centre Commercial Sidi Abderrazzak, Tiflet</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          borderTop: '1px solid #40916c',
          paddingTop: '20px',
          textAlign: 'center',
          color: '#d8f3dc'
        }}>
          <p>
            © 2026 PHYTOS KHALID - Tous droits réservés<br />
            <small>Période de stage - Février 2026</small>
          </p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
            Fait avec <Heart size={14} color="#ff6b6b" style={{ display: 'inline', margin: '0 2px' }} /> pour l'agriculture marocaine
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;