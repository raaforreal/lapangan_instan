import React from 'react';
import './LoginPage.css'; // Kita akan buat file CSS ini nanti

// Menggunakan logo yang sudah diimport (pastikan path ini sudah benar)
import Sidebar from '/assets/sidebar.png'; 

// Icon mata (eye) untuk field password
const EyeIcon = () => (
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
    className="eye-icon"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const LoginPage = () => {
  return (
    <div className="login-page">
      
      {/* Bagian Kiri (Sidebar Biru) */}
      {/* Bagian Kiri (Sidebar) */}
      <div className="login-sidebar">
        <div className="sidebar-logo-container">
          <img src="assets/logo-putih.png" alt="LapIn Logo" className="sidebar-logo" />
        </div>
        <div className="sidebar-text">
          <h2>Booking Lapangan Instan Tanpa Ribet.</h2>
        </div>
      </div>

      {/* Bagian Kanan (Form Login) */}
      <div className="login-form-container">
          <div className="login-form-box">
          <h1 className="login-title">LOGIN</h1>
          
          <div className="input-group">
            <label htmlFor="username">Username / NPM</label>
            <input type="text" id="username" className="input-field" />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input type="password" id="password" className="input-field" />
              <EyeIcon />
            </div>
          </div>
          
          <a href="#" className="lupa-password">Lupa Password</a>

          <button className="login-submit-btn">Login</button>

          <p className="signup-link">
            Belum punya akun? <a href="#">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;