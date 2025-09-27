import React, { useState } from 'react';
import './experencia.scss'

function Experencia({ data }) {

  return (
    <div className="experiencia" id="experiencia">
      {data.map((item, index) => (
        <div key={index} className="experiencia-item">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>  
  );
}

export default Experencia;