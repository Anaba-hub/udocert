import React, { useState } from 'react';
import { FileText, Send, X, Plus, Shield, CheckCircle } from 'lucide-react';

const Submit = () => {
  const [activeTab, setActiveTab] = useState('authentification');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    matricule: '',
    email: '',
    etablissement: '',
    telephone: ''
  });
  const [documents, setDocuments] = useState([]);
  const [recusPaiement, setRecusPaiement] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const etablissements = [
    { value: 'ENSPD', label: 'ENSPD - École Nationale Supérieure Polytechnique de Douala' },
    { value: 'ENSET', label: 'ENSET - École Normale Supérieure d\'Enseignement Technique' },
    { value: 'IUT', label: 'IUT - Institut Universitaire de Technologie' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addDocument = () => {
    const newDoc = {
      id: Date.now(),
      type: 'releve',
      customType: '',
      file: null,
      description: '',
      anneeObtention: ''
    };
    setDocuments([...documents, newDoc]);
  };

  const removeDocument = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  const updateDocument = (id, field, value) => {
    setDocuments(documents.map(doc => 
      doc.id === id ? { ...doc, [field]: value } : doc
    ));
  };

  const handleFileChange = (id, file) => {
    setDocuments(documents.map(doc => 
      doc.id === id ? { ...doc, file } : doc
    ));
  };

  const addRecuPaiement = () => {
    const newRecu = {
      id: Date.now(),
      file: null,
      description: ''
    };
    setRecusPaiement([...recusPaiement, newRecu]);
  };

  const removeRecuPaiement = (id) => {
    setRecusPaiement(recusPaiement.filter(recu => recu.id !== id));
  };

  const updateRecuPaiement = (id, field, value) => {
    setRecusPaiement(recusPaiement.map(recu => 
      recu.id === id ? { ...recu, [field]: value } : recu
    ));
  };

  const handleRecuFileChange = (id, file) => {
    setRecusPaiement(recusPaiement.map(recu => 
      recu.id === id ? { ...recu, file } : recu
    ));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitResult({
        success: true,
        message: `Votre demande de ${activeTab} a été soumise avec succès.`,
        referenceId: "UDC-" + activeTab.toUpperCase().slice(0,4) + "-" + Date.now(),
        service: activeTab
      });
    }, 2000);
  };

  const resetForm = () => {
    setSubmitResult(null);
    setFormData({
      nom: '',
      prenom: '',
      matricule: '',
      email: '',
      etablissement: '',
      telephone: ''
    });
    setDocuments([]);
    setRecusPaiement([]);
  };

  if (submitResult) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-6">
              {submitResult.service === 'certification' ? (
                <Shield className="h-16 w-16 text-blue-900 mx-auto mb-4" />
              ) : (
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              )}
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {submitResult.service === 'certification' ? 'Certification' : 'Authentification'} soumise
            </h2>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-medium">{submitResult.message}</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Numéro de référence :</p>
              <p className="font-mono text-lg font-semibold text-gray-900">{submitResult.referenceId}</p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800 text-sm">
                📧 Un email de confirmation a été envoyé à votre adresse. 
                Conservez votre numéro de référence pour le suivi de votre demande.
              </p>
            </div>
            
            <button 
              onClick={resetForm} 
              className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition font-medium"
            >
              Nouvelle demande
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-blue-900 mb-8 text-center">Soumettre une demande</h2>
        
        {/* Onglets */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('authentification')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                activeTab === 'authentification'
                  ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <CheckCircle className="h-5 w-5 inline mr-2" />
              Authentification
            </button>
            <button
              onClick={() => setActiveTab('certification')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                activeTab === 'certification'
                  ? 'text-blue-900 border-b-2 border-blue-900 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Shield className="h-5 w-5 inline mr-2" />
              Certification
            </button>
          </div>
          
          <div className="p-6">
            <div className="mb-6">
              {activeTab === 'certification' ? (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Service de Certification</h3>
                  <p className="text-blue-800 text-sm">
                    Soumettez une demande de photocopie certifiée de vos effets académiques.
                    Les documents certifiés sont récupérés au service de la scolarité de votre établissement.
                  </p>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-700 mb-2">Service d'Authentification</h3>
                  <p className="text-green-700 text-sm">
                    Soumettez une demande d'authentification vos effets académiques.
                    Le suivi de votre dossier se fait au service du Conseiller Technique du Recteur.
                  </p>
                </div>
              )}
            </div>
            
            <div className="space-y-6">
              {/* Informations personnelles */}
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  placeholder="Nom"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleInputChange}
                  placeholder="Prénom"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  name="matricule"
                  value={formData.matricule}
                  onChange={handleInputChange}
                  placeholder="Matricule"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  name="etablissement"
                  value={formData.etablissement}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Sélectionnez votre établissement</option>
                  {etablissements.map(etab => (
                    <option key={etab.value} value={etab.value}>{etab.label}</option>
                  ))}
                </select>
                <input
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleInputChange}
                  placeholder="Téléphone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Section Documents */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Documents à soumettre</h3>
                  <button
                    type="button"
                    onClick={addDocument}
                    className="flex items-center bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition text-sm"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter un document
                  </button>
                </div>

                {documents.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>Aucun document ajouté. Cliquez sur "Ajouter un document" pour commencer.</p>
                  </div>
                )}

                <div className="space-y-4">
                  {documents.map((doc) => (
                    <div key={doc.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Document #{documents.indexOf(doc) + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeDocument(doc.id)}
                          className="text-red-500 hover:text-red-700 transition"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <select
                          value={doc.type}
                          onChange={(e) => updateDocument(doc.id, 'type', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="releve">Relevé de notes</option>
                          <option value="attestation">Attestation</option>
                          <option value="diplome">Diplôme</option>
                          <option value="autre">Autre</option>
                        </select>
                        
                        <input
                          name="anneeObtention"
                          type="number"
                          min="1960"
                          max="2024"
                          value={doc.anneeObtention}
                          onChange={(e) => updateDocument(doc.id, 'anneeObtention', e.target.value)}
                          placeholder="Année d'obtention"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      {doc.type === 'autre' && (
                        <input
                          type="text"
                          placeholder="Précisez le type de document"
                          value={doc.customType}
                          onChange={(e) => updateDocument(doc.id, 'customType', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                        />
                      )}
                      
                      <textarea
                        placeholder="Description du document (optionnel)"
                        value={doc.description}
                        onChange={(e) => updateDocument(doc.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                      />
                      
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm mb-2">Glissez un fichier ou</p>
                        <label className="cursor-pointer bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition text-sm">
                          Parcourir
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                            onChange={(e) => handleFileChange(doc.id, e.target.files[0])}
                            className="hidden"
                          />
                        </label>
                        {doc.file && (
                          <p className="text-sm text-gray-600 mt-2">
                            📄 {doc.file.name}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Reçus de Paiement */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Reçus de paiement</h3>
                  <button
                    type="button"
                    onClick={addRecuPaiement}
                    className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Ajouter un reçu
                  </button>
                </div>

                {recusPaiement.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>Aucun reçu de paiement ajouté. Cliquez sur "Ajouter un reçu" pour commencer.</p>
                  </div>
                )}

                <div className="space-y-4">
                  {recusPaiement.map((recu) => (
                    <div key={recu.id} className="border border-gray-200 rounded-lg p-4 bg-green-50">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Reçu #{recusPaiement.indexOf(recu) + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeRecuPaiement(recu.id)}
                          className="text-red-500 hover:text-red-700 transition"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <textarea
                        placeholder="Description du paiement (optionnel)"
                        value={recu.description}
                        onChange={(e) => updateRecuPaiement(recu.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent mb-4"
                      />
                      
                      <div className="border-2 border-dashed border-green-300 rounded-lg p-4 text-center">
                        <FileText className="h-8 w-8 text-green-400 mx-auto mb-2" />
                        <p className="text-green-600 text-sm mb-2">Glissez le reçu de paiement ou</p>
                        <label className="cursor-pointer bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm">
                          Parcourir
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                            onChange={(e) => handleRecuFileChange(recu.id, e.target.files[0])}
                            className="hidden"
                          />
                        </label>
                        {recu.file && (
                          <p className="text-sm text-green-600 mt-2">
                            📄 {recu.file.name}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting || documents.length === 0}
                className={`w-full px-6 py-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center ${
                  activeTab === 'certification'
                    ? 'bg-blue-900 hover:bg-blue-800 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  'Soumission en cours...'
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Soumettre la demande de {activeTab}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Submit;