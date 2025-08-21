import React, { useState } from 'react';
import { Upload, CheckCircle, X, School } from 'lucide-react';

const Verify = () => {
  const [verificationMethod, setVerificationMethod] = useState('link');
  const [verificationInput, setVerificationInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerification = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const isValid = Math.random() > 0.3;
      setVerificationResult({
        isValid,
        details: isValid
          ? {
              name: 'Anaba Abraham',
              degree: 'Master en Génie Logiciel',
              mention: 'Très Bien',
              year: '2025',
              school: 'École Nationale Supérieure Polytechnique Douala'
            }
          : null
      });
    }, 2000);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) setVerificationInput(file.name);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">Vérifier un diplôme</h2>
          <p className="text-xl text-gray-600">Validez l'authenticité d'un certificat en quelques clics</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Choix méthode */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Méthode de vérification</h3>
            <div className="flex space-x-4">
              <button onClick={() => setVerificationMethod('link')} className={`px-4 py-2 rounded-lg font-medium ${verificationMethod === 'link' ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                Lien
              </button>
              <button onClick={() => setVerificationMethod('file')} className={`px-4 py-2 rounded-lg font-medium ${verificationMethod === 'file' ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                Fichier JSON
              </button>
            </div>
          </div>

          {/* Champ de saisie */}
          <div className="mb-6">
            {verificationMethod === 'link' ? (
              <input type="url" value={verificationInput} onChange={(e) => setVerificationInput(e.target.value)} placeholder="Lien de vérification" className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Glissez un fichier JSON ou</p>
                <label className="cursor-pointer bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors duration-200">
                  Parcourir
                  <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                </label>
                {verificationInput && <p className="text-sm text-gray-600 mt-2">Fichier: {verificationInput}</p>}
              </div>
            )}
          </div>

          {/* Bouton */}
          <button onClick={handleVerification} disabled={!verificationInput || isLoading} className="w-full bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:bg-gray-400 transition-colors duration-200">
            {isLoading ? 'Vérification en cours...' : 'Vérifier le diplôme'}
          </button>

          {/* Résultat */}
          {verificationResult && (
            <div className="mt-8 p-6 rounded-lg border-2 border-dashed">
              {verificationResult.isValid ? (
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-green-700 mb-2">Diplôme Valide</h3>
                  <p className="text-gray-600 mb-4">Ce certificat est authentique</p>
                  <div className="bg-green-50 p-4 rounded-lg text-left space-y-2">
                    <p><strong>Nom:</strong> {verificationResult.details.name}</p>
                    <p><strong>Diplôme:</strong> {verificationResult.details.degree}</p>
                    <p><strong>Mention:</strong> {verificationResult.details.mention}</p>
                    <p><strong>Année:</strong> {verificationResult.details.year}</p>
                    <p><strong>École:</strong> {verificationResult.details.school}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <X className="h-16 w-16 text-red-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-red-700 mb-2">Diplôme Non Valide</h3>
                  <p className="text-gray-600">Ce certificat n'a pas pu être vérifié</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verify;

