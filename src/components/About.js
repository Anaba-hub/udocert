import React from 'react';
import { Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">À propos d'UDoCert</h2>
          <p className="text-xl text-gray-600">
            Une initiative révolutionnaire pour l'authentification des diplômes universitaires
          </p>
        </div>

        <div className="space-y-12">
          <div className="bg-blue-50 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">Notre Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              UDoCert est né de la nécessité de créer un système d'authentification des diplômes 
              fiable et transparent pour l'Université de Douala. Notre plateforme utilise la 
              technologie blockchain pour garantir l'intégrité et la vérifiabilité des certificats 
              académiques, éliminant ainsi les risques de falsification.
            </p>
          </div>

          <div className="bg-green-50 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold text-green-700 mb-4">Partenariat avec le CDNU</h3>
            <p className="text-gray-700 leading-relaxed">
              En collaboration avec le Centre de Développement du Numérique Universitaire (CDNU), 
              nous développons une solution complète qui s'intègre parfaitement dans l'écosystème 
              numérique de l'université.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">Technologie Blockcerts</h3>
            <p className="text-gray-700 leading-relaxed">
              UDoCert s'appuie sur la technologie Blockcerts, un standard ouvert pour la création, 
              l'émission et la vérification de certificats basés sur la blockchain.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center bg-white p-6 rounded-xl shadow-lg">
              <Shield className="h-16 w-16 text-blue-900 mr-4" />
              <div className="text-left">
                <h4 className="text-xl font-semibold text-blue-900">Université de Douala</h4>
                <p className="text-gray-600">Partenaire officiel UDoCert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

