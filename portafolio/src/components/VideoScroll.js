import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Clase para manejar secuencia de fotogramas con scroll
 */
class VideoScroll {
  constructor(imageElement) {
    this.imageElement = imageElement;
    this.frames = [];
    this.totalFrames = 180; // Número total de fotogramas disponibles (cada 5 números hasta 900)
    this.currentFrame = 0;
    this.isLoaded = false;
    this.init();
  }

  init() {
    if (!this.imageElement) return;

    gsap.registerPlugin(ScrollTrigger);
    this.generateFramePaths();
    this.preloadFrames();
    this.setupFrameSequence();
  }

  generateFramePaths() {
    // Generar las rutas de todos los fotogramas basado en los archivos reales
    // Los archivos van cada 5 números: scene00001, scene00006, scene00011, scene00016, etc.
    const frameNumbers = [];
    
    // Generar números desde 1 hasta aproximadamente 900, incrementando de 5 en 5
    for (let i = 1; i <= 900; i += 5) {
      frameNumbers.push(i);
    }
    
    frameNumbers.forEach(num => {
      const frameNumber = String(num).padStart(5, '0');
      this.frames.push(`/img/fotogramas/scene${frameNumber}.png`);
    });
  }

  preloadFrames() {
    // Precargar las primeras imágenes para inicio inmediato
    this.preloadedImages = [];
    const framesToPreload = Math.min(10, this.frames.length);
    
    for (let i = 0; i < framesToPreload; i++) {
      const img = new Image();
      img.src = this.frames[i];
      this.preloadedImages.push(img);
    }
    
    // Mostrar el primer fotograma
    if (this.frames.length > 0) {
      this.imageElement.src = this.frames[0];
      this.isLoaded = true;
    }
  }

  setupFrameSequence() {
    // Simular carga de "video" con fotogramas
    setTimeout(() => {
      this.playFrameSequence();
      this.createScrollTrigger();
    }, 100);
  }

  setFrame(frameIndex) {
    if (!this.isLoaded || frameIndex < 0 || frameIndex >= this.frames.length) return;
    
    this.currentFrame = frameIndex;
    this.imageElement.src = this.frames[frameIndex];
  }

  playFrameSequence() {
    if (!this.isLoaded) return;
    
    // Reproducir del fotograma 1 al 211
    const startIndex = 0; // scene00001.png es el primer fotograma
    
    // Buscar el índice exacto del fotograma 201
    // Como van cada 5 números: 1, 6, 11, 16, 21... 206, 211
    // El fotograma 211 está en la posición: (211-1)/5 = 42
    const targetFrame211Index = Math.floor((161 - 1) / 5);
    const finalIndex = Math.min(targetFrame211Index, this.frames.length - 1);
    
    let currentIndex = startIndex;
    
    const playNextFrame = () => {
      if (currentIndex <= finalIndex) {
        this.setFrame(currentIndex);
        currentIndex++;
        
        if (currentIndex <= finalIndex) {
          // Calcular la desaceleración gradual en los últimos fotogramas
          const remainingFrames = finalIndex - currentIndex + 1;
          
          let interval = 34; // Velocidad base
          
          // Ralentizar gradualmente en los últimos 10 fotogramas
          if (remainingFrames <= 15) {
            // Aumentar el intervalo progresivamente (más lento)
            const slowdownFactor = (11 - remainingFrames) / 10; // 0.1 a 1.0
            interval = 30 + (slowdownFactor * 44); // De 30ms a 150ms gradualmente
          }
          
          setTimeout(playNextFrame, interval);
        }
      }
    };
    
    // Iniciar desde el primer fotograma (scene00001.png)
    this.setFrame(startIndex);
    setTimeout(playNextFrame, 200); // Esperar solo 200ms antes de comenzar la secuencia
  }

  playFrameSequenceForDuration(duration = 3000, interval = 300) {
    if (!this.isLoaded) return;
    
    const totalFramesToShow = Math.floor(duration / interval);
    let currentIndex = 0;
    
    const playNextFrame = () => {
      if (currentIndex < totalFramesToShow && currentIndex < this.frames.length) {
        this.setFrame(currentIndex);
        currentIndex++;
        
        if (currentIndex < totalFramesToShow && currentIndex < this.frames.length) {
          setTimeout(playNextFrame, interval);
        }
      }
    };
    
    playNextFrame();
  }

  showSpecificFrames(frameIndices = [], interval = 500) {
    if (!this.isLoaded || frameIndices.length === 0) return;
    
    let currentFrameIndex = 0;
    
    const showNextFrame = () => {
      if (currentFrameIndex < frameIndices.length) {
        const frameIndex = frameIndices[currentFrameIndex];
        this.setFrame(frameIndex);
        
        currentFrameIndex++;
        
        if (currentFrameIndex < frameIndices.length) {
          setTimeout(showNextFrame, interval);
        }
      }
    };
    
    showNextFrame();
  }

  createScrollTrigger() {
    // ScrollTrigger principal para la sección tecnologias
    ScrollTrigger.create({
      trigger: '.tecnologias',
      start: '200px bottom',
      markers: true,
      onEnter: () => {
        console.log('onEnter activado - reproduciendo fotogramas 201 al 406');
        // Reproducir del fotograma 201 al 406 cuando se entra a tecnologías
        this.playFrameSequenceRange(161, 406, 50); // 50ms entre fotogramas
      },
      onLeave: () => {
        console.log('onLeave activado - saliendo hacia abajo');
      },
      onLeaveBack: () => {
        console.log('onLeaveBack activado - reproduciendo fotogramas 406 al 211 en reversa');
        // Reproducir del fotograma 406 al 211 en reversa cuando se va hacia atrás (subiendo)
        this.playFrameSequenceRange(161, 406, 34, true); // true para reversa
      },
      onUpdate: (self) => {
        console.log('Progreso en tecnologías:', self.progress);
      }

    });
  }

  playFrameSequenceRange(startFrameNumber, endFrameNumber, interval = 200, reverse = false) {
    if (!this.isLoaded) return;
    
    // Encontrar los índices en el array que corresponden a estos números de fotograma
    const startIndex = this.frames.findIndex(frame => {
      const frameNum = parseInt(frame.match(/scene(\d+)\.png/)[1]);
      return frameNum >= startFrameNumber;
    });
    
    const endIndex = this.frames.findIndex(frame => {
      const frameNum = parseInt(frame.match(/scene(\d+)\.png/)[1]);
      return frameNum >= endFrameNumber;
    });
    
    const actualStartIndex = startIndex !== -1 ? startIndex : 22; // Aproximadamente scene00221
    const actualEndIndex = endIndex !== -1 ? endIndex : 30; // Aproximadamente scene00301
    
    let currentIndex = reverse ? actualEndIndex : actualStartIndex;
    
    const playNextFrame = () => {
      // Verificar límites según la dirección
      const withinBounds = reverse 
        ? (currentIndex >= actualStartIndex && currentIndex >= 0)
        : (currentIndex <= actualEndIndex && currentIndex < this.frames.length);
      
      if (withinBounds) {
        this.setFrame(currentIndex);
        
        // Incrementar o decrementar según la dirección
        if (reverse) {
          currentIndex--;
        } else {
          currentIndex++;
        }
        
        // Verificar si continuar
        const shouldContinue = reverse 
          ? (currentIndex >= actualStartIndex && currentIndex >= 0)
          : (currentIndex <= actualEndIndex && currentIndex < this.frames.length);
        
        if (shouldContinue) {
          setTimeout(playNextFrame, interval);
        }
      }
    };
    
    // Iniciar la secuencia
    playNextFrame();
  }

  /**
   * Reproduce una secuencia de fotogramas en reversa
   */
  playFrameSequenceReverse(startFrameNumber, endFrameNumber, interval = 200) {
    return this.playFrameSequenceRange(startFrameNumber, endFrameNumber, interval, true);
  }

  /**
   * Reproduce la secuencia completa en reversa
   */
  playCompleteSequenceReverse(interval = 34) {
    if (!this.isLoaded) return;
    
    const startIndex = this.frames.length - 1; // Último fotograma
    const endIndex = 0; // Primer fotograma
    
    let currentIndex = startIndex;
    
    const playPreviousFrame = () => {
      if (currentIndex >= endIndex) {
        this.setFrame(currentIndex);
        currentIndex--;
        
        if (currentIndex >= endIndex) {
          // Acelerar gradualmente en reversa (efecto opuesto a la desaceleración)
          const remainingFrames = currentIndex - endIndex + 1;
          
          let calculatedInterval = interval;
          
          // Acelerar en los últimos fotogramas
          if (remainingFrames <= 15) {
            const speedupFactor = (15 - remainingFrames) / 15; // 0.0 a 1.0
            calculatedInterval = interval - (speedupFactor * (interval * 0.7)); // Reducir hasta 30% del intervalo original
          }
          
          setTimeout(playPreviousFrame, calculatedInterval);
        }
      }
    };
    
    // Iniciar desde el último fotograma
    playPreviousFrame();
  }

  /**
   * Alterna entre reproducción normal y reversa
   */
  playPingPong(startFrameNumber, endFrameNumber, interval = 200, cycles = 1) {
    if (!this.isLoaded || cycles <= 0) return;
    
    let currentCycle = 0;
    
    const executeCycle = () => {
      if (currentCycle < cycles) {
        // Reproducir hacia adelante
        this.playFrameSequenceRange(startFrameNumber, endFrameNumber, interval, false);
        
        // Después de un tiempo, reproducir hacia atrás
        const forwardDuration = this.calculateSequenceDuration(startFrameNumber, endFrameNumber, interval);
        
        setTimeout(() => {
          this.playFrameSequenceRange(startFrameNumber, endFrameNumber, interval, true);
          currentCycle++;
          
          // Programar el siguiente ciclo si es necesario
          if (currentCycle < cycles) {
            const reverseDuration = this.calculateSequenceDuration(startFrameNumber, endFrameNumber, interval);
            setTimeout(executeCycle, reverseDuration + 100); // 100ms de pausa entre ciclos
          }
        }, forwardDuration + 100); // 100ms de pausa antes de la reversa
      }
    };
    
    executeCycle();
  }

  /**
   * Calcula la duración aproximada de una secuencia
   */
  calculateSequenceDuration(startFrameNumber, endFrameNumber, interval) {
    const startIndex = this.frames.findIndex(frame => {
      const frameNum = parseInt(frame.match(/scene(\d+)\.png/)[1]);
      return frameNum >= startFrameNumber;
    });
    
    const endIndex = this.frames.findIndex(frame => {
      const frameNum = parseInt(frame.match(/scene(\d+)\.png/)[1]);
      return frameNum >= endFrameNumber;
    });
    
    const frameCount = Math.abs(endIndex - startIndex) + 1;
    return frameCount * interval;
  }

  destroy() {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.killTweensOf(this.imageElement);
  }
}

export default VideoScroll;