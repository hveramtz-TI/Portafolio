import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Proyectos from './components/proyectos/proyectos';
import Certificados from './components/certificados/certificados';
import QuienSoy from './components/quienSoy/quienSoy';
import Tecnologias from './components/tecnologias/tecnologias';
import HeaderHamburguesa from './components/header/headerHamburguesa';
import Experencia from './components/experiencia/experencia';
import VideoScroll from './components/VideoScroll';

// Importa los datos desde archivos JSON
import proyectosDataJson from './assets/json/proyectos.json';
import certificadosDataJson from './assets/json/certificados.json';
import experienciaDataJson from './assets/json/experencia.json';
import './App.scss';

function App() {
  const [proyectosData, setProyectosData] = useState([]);
  const [certificadosData, setCertificadosData] = useState([]);
  const [experenciaData, setExperenciaData] = useState([]);
  const frameRef = useRef(null);
  const frameScrollRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Carga los datos desde los archivos JSON
    setProyectosData(proyectosDataJson);
    setCertificadosData(certificadosDataJson);
    setExperenciaData(experienciaDataJson);
  }, []);

  useEffect(() => {
    // Inicializar Lenis para scroll suave
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Función para actualizar Lenis
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Inicializar VideoScroll para manejar la funcionalidad de fotogramas
    if (frameRef.current) {
      frameScrollRef.current = new VideoScroll(frameRef.current);
    }

    // Efecto de mouse parallax (solo en desktop)
    const handleMouseMove = (e) => {
      // No aplicar parallax en dispositivos móviles
      if (isMobile) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calcular la posición relativa del mouse (de -1 a 1)
      const xPos = (clientX / innerWidth - 0.5) * 2;
      const yPos = (clientY / innerHeight - 0.5) * 2;
      
      setMousePosition({ x: xPos, y: yPos });
      
      // Aplicar el efecto parallax a la imagen de fondo
      if (frameRef.current) {
        const moveX = xPos * 20; // Ajusta la intensidad del movimiento
        const moveY = yPos * 20; // Ajusta la intensidad del movimiento
        
        frameRef.current.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) scale(1.2)`;
      }
    };

    // Resetear posición en móvil
    const resetImagePosition = () => {
      if (frameRef.current && isMobile) {
        frameRef.current.style.transform = `translate(-50%, -50%) scale(1.2)`;
      }
    };

    // Añadir el event listener solo en desktop
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    } else {
      resetImagePosition();
    }

    // Cleanup
    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
      
      // Limpiar VideoScroll
      if (frameScrollRef.current) {
        frameScrollRef.current.destroy();
        frameScrollRef.current = null;
      }
    };
  }, [isMobile]);

  return (
    <div className="App">
      <img
        ref={frameRef}
        className="background-video"
        alt="Background sequence"
        src="/img/fotogramas/scene00001.png"
      />
      
      {/* Overlay para oscurecer el video si es necesario */}
      <div className="video-overlay"></div>
      
      {/* Contenido principal */}
      <div className="content">
        <HeaderHamburguesa />
        <QuienSoy />
        <Tecnologias />
        <Experencia data={experenciaData} />
        <div id="proyectos">
          <Proyectos data={proyectosData} />
        </div>
        
        <div id="certificados">
          <Certificados data={certificadosData} />
        </div>
      </div>
    </div>
  );
}

export default App;
