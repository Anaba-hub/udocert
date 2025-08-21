import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, Upload, Lock, Award, Users } from 'lucide-react';

const Accueil = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
          La confiance numérique pour les diplômes de l'Université de Douala
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
          UDoCert révolutionne l'authentification des diplômes universitaires grâce à la technologie blockchain, 
          garantissant sécurité, transparence et fiabilité.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button onClick={() => navigate('/verify')} className="bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 flex items-center justify-center">
            <CheckCircle className="mr-2 h-5 w-5" />
            Vérifier un diplôme
          </button>
          <button onClick={() => navigate('/submit')} className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center justify-center">
            <Upload className="mr-2 h-5 w-5" />
            Soumettre une demande
          </button>
        </div>
        <div className="text-center mb-16">
          <div className="inline-block p-8 bg-white rounded-2xl shadow-xl">
            <Shield className="h-32 w-32 text-blue-900 mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Certification Blockchain</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Lock className="h-12 w-12 text-blue-900 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Sécurité</h3>
            <p className="text-gray-600">Technologie blockchain garantissant l'intégrité des données</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Certification</h3>
            <p className="text-gray-600">Validation instantanée et vérifiable par tous</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Users className="h-12 w-12 text-blue-900 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Confiance</h3>
            <p className="text-gray-600">Reconnaissance internationale des diplômes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accueil;