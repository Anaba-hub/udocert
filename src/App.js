import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Accueil from './components/Accueil';
import About from './components/About';
import Verify from './components/Verify';
import Submit from './components/Submit';
import Contact from './components/Contact';

const UDoCertApp = () => {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/about" element={<About />} />
          <Route path="/verify" element={<Verify />} />
          {/* Route pour vérifier un certificat spécifique par ID */}
          <Route path="/certificates/:id" element={<Verify />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default UDoCertApp;