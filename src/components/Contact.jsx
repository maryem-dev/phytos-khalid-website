import React from 'react';
import { Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const whatsappNumber = "212668950969";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <section id="contact" style={{ backgroundColor: '#f5ebe0' }}>
      <div className="container">
        <h2>Contactez-nous</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginTop: '40px'
        }}>
          {/* Informations de contact */}
          <div>
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#2d6a4f', marginBottom: '30px' }}>Informations</h3>
              
              {/* WhatsApp */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
                <div style={{
                  backgroundColor: '#25D366',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Phone color="white" size={24} />
                </div>
                <div>
                  <strong style={{ color: '#666' }}>WhatsApp</strong>
                  <p style={{ color: '#333' }}>+212 668-950969</p>
                </div>
              </div>

              {/* Adresse */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
                <div style={{
                  backgroundColor: '#2d6a4f',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <MapPin color="white" size={24} />
                </div>
                <div>
                  <strong style={{ color: '#666' }}>Adresse</strong>
                  <p style={{ color: '#333' }}>
                    Centre Commercial Sidi Abderrazzak<br />
                    Tiflet, Maroc
                  </p>
                </div>
              </div>

              {/* Horaires */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  backgroundColor: '#40916c',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Clock color="white" size={24} />
                </div>
                <div>
                  <strong style={{ color: '#666' }}>Horaires d'ouverture</strong>
                  <p style={{ color: '#333' }}>
                    Lundi - Samedi: 8h00 - 19h00<br />
                    Dimanche: Fermé
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Carte et WhatsApp Button */}
          <div>
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Envoyez-nous un message</h3>
              
              {/* Image de localisation */}
              <div style={{
                backgroundColor: '#e9ecef',
                height: '200px',
                borderRadius: '10px',
                marginBottom: '25px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage: 'url("https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}>
                <div style={{
                  backgroundColor: 'rgba(45, 106, 79, 0.8)',
                  padding: '10px 20px',
                  borderRadius: '30px',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <MapPin size={20} />
                  <span>Centre Commercial Sidi Abderrazzak</span>
                </div>
              </div>

              <p style={{ marginBottom: '25px', color: '#666' }}>
                Cliquez sur le bouton ci-dessous pour nous contacter directement sur WhatsApp
              </p>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: '#25D366',
                  color: 'white',
                  padding: '15px 40px',
                  borderRadius: '30px',
                  textDecoration: 'none',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'transform 0.3s',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                <Send size={20} />
                Envoyer un message WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;