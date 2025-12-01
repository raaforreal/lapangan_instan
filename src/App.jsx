import React , { useState } from 'react';
import './App.css';
import LoginPage from './LoginPage'; 
import './LoginPage.css';

// Komponen Navbar
const Navbar = ({ onLoginClick, onLogoClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/assets/logo.png" alt="LapIn Logo" className="logo-image" />
      </div>
      <button className="login-btn" onClick={onLoginClick}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="login-icon"
        >
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" x2="3" y1="12" y2="12" />
        </svg>
        Login
      </button>
    </nav>
  );
};

// Komponen Hero (Bagian Tengah)
const Hero = () => {
  return (
    <header className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">LAPIN</h1>
          <p className="hero-desc">
            LapIn (Lapangan Instan) adalah sebuah platform yang mempermudah proses 
            pemesanan lapangan olahraga kampus secara cepat dan efisien. Pengguna 
            hanya perlu membuka website, memilih lapangan, serta menentukan jadwal 
            sesuai kebutuhan. Dengan LapIn, proses pemesanan menjadi lebih teratur, 
            praktis, dan bebas dari kendala perebutan jadwal.
          </p>
          <button className="cta-button">Booking Sekarang</button>
        </div>
      </div>
    </header>
  );
};

// Komponen Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Kolom 1 */}
        <div className="footer-column">
          <h3 className="footer-heading">Lokasi LapIn</h3>
          <div className="footer-divider"></div>
          <p>Jl. Akses Kelapa Dua Kelapa Dua, Cimanggis</p>
          <p>Phone : 8719525, 8710561, 8727541</p>
          <p>ext. 103,106 Fax : 8710561</p>
        </div>

        {/* Kolom 2 */}
        <div className="footer-column">
          <h3 className="footer-heading">UG Direktori</h3>
          <div className="footer-divider"></div>
          <ul className="footer-links">
            <li><a href="#">UG BAAK</a></li>
            <li><a href="#">UG STUDENT SITE</a></li>
            <li><a href="#">UG V-CLASS</a></li>
            <li><a href="#">UG LIBRARY</a></li>
          </ul>
        </div>

        {/* Kolom 3 */}
        <div className="footer-column">
          <h3 className="footer-heading">Link</h3>
          <div className="footer-divider"></div>
          <ul className="footer-links">
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Tutorial Peminjaman</a></li>
            <li><a href="#">Instagram Sport Center</a></li>
            <li><a href="#">Instagram LapIn</a></li>
          </ul>
        </div>
      </div>
      
      <div className="copyright">
        &copy;2025 LapIn All Rights Reserved
      </div>
    </footer>
  );
};

function App() {
  const [showLoginPage, setShowLoginPage] = useState(false);

  const handleLoginClick = () => {
    setShowLoginPage(true);
  };

  const handleBackClick = () => {
    setShowLoginPage(false);
  };

  return (
    <div className="App">
      {showLoginPage ? (
        <LoginPage onBackClick={handleBackClick} />
      ) : (
        <>
          <Navbar onLoginClick={handleLoginClick} />
          <Hero />
          <Footer />  
        </>
      )}
    </div>
  );
}

export default App;