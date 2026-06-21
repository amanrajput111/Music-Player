import React from 'react';
import { Play } from 'lucide-react';
import './Card.css';

const Card = ({ title, description, image, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <div className="card-image-container">
        {image ? (
          <img src={image} alt={title} className="card-image" />
        ) : (
          <div className="card-image placeholder"></div>
        )}
        <button className="card-play-btn">
          <Play size={24} fill="black" />
        </button>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

export default Card;
