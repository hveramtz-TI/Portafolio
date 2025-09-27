import React, { useEffect, useRef } from 'react';
import tecnologias from '../../assets/json/tecnologias.json';
import './tecnologias.scss';

function Tecnologias() {
  const [isMobile, setIsMobile] = React.useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="tecnologias" id="tecnologias">
      <h2 className="tecnologias-titulo">Tecnologías</h2>
      <div className="tecnologias_container">
        {tecnologias.map((tecnologia, index) => (
          <div key={index} className={`chip-tecnologia chip-${tecnologia.nombre.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
            <img src={tecnologia.icono} alt={tecnologia.nombre} className="tecnologia-icon" />
            {!isMobile && <h3>{tecnologia.nombre}</h3>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tecnologias;
