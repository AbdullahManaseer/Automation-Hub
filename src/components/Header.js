import React from 'react';

const Header = ({ setPage }) => {
  return (
    <header className="navbar">
      <div className="nav-links">
        <button 
          onClick={() => setPage('home')} 
          style={{background:'none', border:'none', color:'white', cursor:'pointer'}}
        >
          الرئيسية
        </button>
        <button 
          onClick={() => setPage('orders')} 
          style={{background:'none', border:'none', color:'white', cursor:'pointer', marginLeft:'15px'}}
        >
          طلب خدمة
        </button>
        <a href="https://mostaql.com/u/Abdullah_Alslayta" target="_blank" rel="noreferrer">مستقل</a>
        <a href="https://github.com/AbdullahManaseer" target="_blank" rel="noreferrer">لينكد إن</a>
      </div>
      <div className="nav-logo">Automation <span>Hub</span></div>
    </header>
  );
};

export default Header; 