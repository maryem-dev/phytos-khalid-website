import React from 'react';
import { Phone, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav style={{
      backgroundColor: '#2d6a4f',
      padding: '1rem 2rem',
      position: 'fixed',
      width: '100%',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            backgroundColor: '#f5ebe0',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#2d6a4f',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            PK
          </div>
          <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>
            PHYTOS KHALID
          </span>
        </div>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '30px', '@media (min-width: 768px)': { display: 'flex' } }}>
          {['Accueil', 'À propos', 'Produits', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'white', textDecoration: 'none' }}>
              {item}
            </a>
          ))}
        </div>

        {/* WhatsApp Button */}
        <a href="https://wa.me/212668950969" target="_blank" rel="noopener noreferrer" style={{
          backgroundColor: '#25D366',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}>
          <Phone size={18} />
          <span>Contactez-nous</span>
        </a>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} style={{
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          display: 'block',
          '@media (min-width: 768px)': { display: 'none' }
        }}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{
          backgroundColor: '#40916c',
          padding: '1rem',
          marginTop: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>
          {['Accueil', 'À propos', 'Produits', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'white', textDecoration: 'none' }}>
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;