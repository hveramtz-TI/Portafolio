import React, { useEffect, useRef } from 'react';
import { Card, Chip } from '../common';
import imgPerfil from '/img/foto-perfil.webp';
import contactos from '../../assets/json/contacto.json';
import './quienSoy.scss';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function QuienSoy() {

  

  return (
    <div className='quien-soy' id='quien-soy'>
      <div className='content-container'>
        <div className='perfil'>
          <img src={imgPerfil} alt='Foto de perfil' />
          <p>
            Hector Vera
          </p>
          <p>
            Ingeniero de Ejecucion en Informatica de la PUCV.
          </p>
        </div>
        <div className='info'>
          <p>Soy un desarrollador web con experiencia en la creación de aplicaciones modernas y responsivas.</p>
          <p>
            Me apasiona aprender nuevas tecnologías y mejorar mis habilidades constantemente.
          </p>
        </div>
      </div>
    </div>
  );
}

export default QuienSoy;