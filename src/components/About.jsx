import React from 'react';
import { MapPin, User, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="à propos" style={{ backgroundColor: '#f5ebe0' }}>
      <div className="container">
        <h2>À Propos de Nous</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginTop: '40px'
        }}>
          {/* Carte 1: Qui sommes-nous */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <User size={40} color="#2d6a4f" style={{ marginBottom: '20px' }} />
            <h3 style={{ color: '#2d6a4f', marginBottom: '15px' }}>Qui sommes-nous ?</h3>
            <p>
              <strong>Khalid Lazreg</strong>, expert en matériel agricole avec plus de 15 ans d'expérience 
              dans la région de Tiflet. Notre mission est de fournir aux agriculteurs les meilleurs 
              produits pour optimiser leurs récoltes.
            </p>
          </div>

          {/* Carte 2: Notre emplacement */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <MapPin size={40} color="#2d6a4f" style={{ marginBottom: '20px' }} />
            <h3 style={{ color: '#2d6a4f', marginBottom: '15px' }}>Notre emplacement</h3>
            <p>
              <strong>Centre Commercial Sidi Abderrazzak</strong><br />
              Tiflet, Maroc<br />
              Venez nous rendre visite pour découvrir tous nos produits en personne !
            </p>
          </div>

          {/* Carte 3: Notre engagement */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <Award size={40} color="#2d6a4f" style={{ marginBottom: '20px' }} />
            <h3 style={{ color: '#2d6a4f', marginBottom: '15px' }}>Notre engagement</h3>
            <p>
              • Produits de qualité supérieure<br />
              • Conseils personnalisés<br />
              • Prix compétitifs<br />
              • Service après-vente
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;