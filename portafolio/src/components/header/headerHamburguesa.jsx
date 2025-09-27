import React, { useState } from 'react';
import logo from '/img/logos/Hv.webp';
import './headerHamburguesa.scss';

function HeaderHamburguesa() {

  return (
    <header>
      <div className='header-logo'>
        <img src={logo} alt="Logo" />
      </div>
      <nav>
        <a href="#quiensoy">¿Quién soy?</a>
        <a href="#experiencia">Experiencia</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#certificados">Certificados</a>
      </nav>
    </header>
  );
}

export default HeaderHamburguesa;