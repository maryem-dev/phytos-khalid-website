import React from 'react';

const Hero = () => {
  return (
    <section id="accueil" style={{
      height: '100vh',
      background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'white',
      marginTop: '70px'
    }}>
      <div style={{ maxWidth: '800px', padding: '20px' }}>
        <h1 style={{
          fontSize: '3.5rem',
          marginBottom: '20px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
        }}>
          PHYTOS KHALID
        </h1>
        <p style={{
          fontSize: '1.5rem',
          marginBottom: '30px',
          textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
        }}>
          Votre partenaire de confiance pour l'agriculture moderne
        </p>
        <p style={{
          fontSize: '1.2rem',
          marginBottom: '40px',
          backgroundColor: 'rgba(45, 106, 79, 0.8)',
          padding: '15px',
          borderRadius: '10px'
        }}>
          Matériel agricole • PVC • Manchons • Coudes • Pulvérisateurs<br />
          Engrais • Insecticides • Palettes d'énergie solaire
        </p>
        <a href="#contact" style={{
          backgroundColor: '#2d6a4f',
          color: 'white',
          padding: '15px 30px',
          borderRadius: '30px',
          textDecoration: 'none',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          transition: 'background-color 0.3s',
          border: '2px solid white'
        }}>
          Contactez-nous sur WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Hero;