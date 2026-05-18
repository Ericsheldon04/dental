import { useState, useEffect } from 'react';
import './OverlayMenu.css';

const NAV = [
  { id: 'home', label: 'Home', subtitle: 'Start journey' },
  { id: 'specialists', label: 'Specialists', subtitle: 'Meet our doctors' },
  { id: 'services', label: 'Services', subtitle: 'Our expertise' },
  { id: 'about', label: 'Gallery', subtitle: 'Explore clinic' },
  { id: 'contact', label: 'Contact', subtitle: 'Get in touch' },
];

const OverlayMenu = ({ isOpen, onClose, scrollTo }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  return (
    <div className={`overlay-menu ${isOpen ? 'is-open' : ''}`}>
      <div className="overlay-bg"></div>
      <div className="overlay-content">
        <div className="container">
          <div className="overlay-header">
            <div className="overlay-brand">
              <img src={new URL('./assets/Untitled design (16).png', import.meta.url).href} alt="Vijaiya Dental" className="overlay-logo" />
            </div>
            <button className="close-btn" onClick={onClose}>Close</button>
          </div>

          <nav className="overlay-nav">
            <ul className="overlay-list">
              {NAV.map((item, index) => (
                <li key={item.id} style={{ '--index': index }}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                      onClose();
                    }}
                  >
                    <span className="nav-num">0{index + 1}</span>
                    <span className="nav-label">{item.label}</span>
                    <span className="nav-subtitle">{item.subtitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="overlay-footer">
            <div className="overlay-info">
              <p>827/A, Main Road, Kollidam</p>
              <p>Sirkazhi</p>
            </div>
            <div className="overlay-social">
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverlayMenu;
