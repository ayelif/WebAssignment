import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; 

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">Anasayfa</h1>
      <p className="home-description">Lütfen görüntülemek istediğiniz listeyi seçin:</p>
      <nav className="home-nav">
        <ul className="home-nav-list">
          <li className="home-nav-item">
            <Link to="/users" className="home-nav-link">Kullanıcı Listesi</Link>
          </li>
          <li className="home-nav-item">
            <Link to="/posts" className="home-nav-link">Gönderi Listesi</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Home;