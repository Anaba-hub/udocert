import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center mb-4">
              <Shield className="h-8 w-8 mr-2" />
              <span className="text-xl font-bold">UDoCert</span>
            </Link>
            <p className="text-blue-100">Authentification sécurisée des diplômes universitaires par la blockchain</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-100">
              <li>
                <Link to="/verify" className="hover:text-white transition-colors duration-200">
                  Vérification de diplômes
                </Link>
              </li>
              <li>
                <Link to="/submit" className="hover:text-white transition-colors duration-200">
                  Authentification
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors duration-200">
                  Support technique
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">À propos</h4>
            <ul className="space-y-2 text-blue-100">
              <li>
                <Link to="https://www.univ-douala.cm" className="hover:text-white transition-colors duration-200">
                  Université de Douala
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors duration-200">
                  CDNU
                </Link>
              </li>
              <li>
                <Link to="https://www.blockcerts.org/about.html" className="hover:text-white transition-colors duration-200">
                  Technologie Blockcerts
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-blue-100">
              <li>
                <a href="mailto:udocert@univ-douala.cm" className="hover:text-white transition-colors duration-200">
                  udocert@univ-douala.cm
                </a>
              </li>
              <li>
                <a href="tel:+237233404700" className="hover:text-white transition-colors duration-200">
                  +237 233 40 47 00
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors duration-200">
                  Douala, Cameroun
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-100">
          <p>&copy; 2025 UDoCert - Université de Douala. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;