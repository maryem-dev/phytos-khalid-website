import React from 'react';
import img1 from '../assets/images/agriculture-1.jpg';
import img2 from '../assets/images/agriculture-2.jpg';
import img3 from '../assets/images/agriculture-3.jpg';
const Products = () => {
  const categories = [
    {
      name: "Matériel d'irrigation",
      icon: "💧",
      products: [
        { name: "Polytillènes", description: "Films plastique pour serres agricoles" },
        { name: "Tuyaux PVC", description: "Différents diamètres pour irrigation" },
        { name: "Manchons", description: "Raccords pour tuyaux PVC" },
        { name: "Coudes", description: "Coudes PVC à 45° et 90°" }
      ]
    },
    {
      name: "Produits phytosanitaires",
      icon: "🌱",
      products: [
        { name: "Engrais agricoles", description: "NPK, urée, engrais foliaires" },
        { name: "Insecticides", description: "Protection contre les nuisibles" },
        { name: "Fongicides", description: "Traitement des maladies des plantes" },
        { name: "Herbicides", description: "Désherbage sélectif" }
      ]
    },
    {
      name: "Équipements",
      icon: "🚜",
      products: [
        { name: "Pulvérisateurs", description: "Manuels et à dos" },
        { name: "Palettes solaires", description: "Panneaux pour énergie solaire" },
        { name: "Outillage", description: "Outils agricoles divers" },
        { name: "Systèmes goutte-à-goutte", description: "Kit d'irrigation localisée" }
      ]
    }
  ];

  const productImages = [img1, img2, img3];

  return (
    <section id="produits" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <h2>Nos Produits</h2>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '40px', color: '#666' }}>
          Découvrez notre large gamme de produits agricoles de qualité
        </p>

        {/* Images d'exemple */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '50px'
        }}>
          {productImages.map((img, index) => (
            <img 
              key={index}
              src={img}
              alt="Produits agricoles"
              style={{
                width: '100%',
                height: '250px',
                objectFit: 'cover',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
            />
          ))}
        </div>

        {/* Catégories de produits */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          {categories.map((category, index) => (
            <div key={index} style={{
              backgroundColor: '#f9f9f9',
              borderRadius: '10px',
              padding: '25px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              borderTop: '4px solid #2d6a4f'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{category.icon}</div>
              <h3 style={{ color: '#2d6a4f', marginBottom: '20px', fontSize: '1.5rem' }}>
                {category.name}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {category.products.map((product, i) => (
                  <li key={i} style={{
                    marginBottom: '15px',
                    paddingBottom: '15px',
                    borderBottom: i < category.products.length - 1 ? '1px solid #ddd' : 'none'
                  }}>
                    <strong style={{ color: '#40916c' }}>{product.name}</strong>
                    <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                      {product.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Message de qualité */}
        <div style={{
          marginTop: '50px',
          backgroundColor: '#d8f3dc',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1.2rem', color: '#2d6a4f' }}>
            ✓ Tous nos produits sont sélectionnés pour leur qualité et leur efficacité
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;