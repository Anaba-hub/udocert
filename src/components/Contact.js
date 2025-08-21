import React, { useState } from 'react';
import { CheckCircle, Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitResult({ success: true, message: "Votre message a été envoyé avec succès." });
      setFormData({ nom: '', email: '', sujet: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-blue-900 mb-6 text-center">Contact</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold text-blue-900 mb-6">Informations de contact</h3>
            <div className="space-y-6">
              <div className="flex items-start"><Mail className="h-6 w-6 text-blue-900 mt-1 mr-4" /><div><h4 className="font-semibold text-gray-800">Email</h4><p className="text-gray-600">udocert@univ-douala.cm</p></div></div>
              <div className="flex items-start"><Phone className="h-6 w-6 text-blue-900 mt-1 mr-4" /><div><h4 className="font-semibold text-gray-800">Téléphone</h4><p className="text-gray-600">+237 233 40 47 00</p></div></div>
              <div className="flex items-start"><MapPin className="h-6 w-6 text-blue-900 mt-1 mr-4" /><div><h4 className="font-semibold text-gray-800">Adresse</h4><p className="text-gray-600">Université de Douala, Cameroun</p></div></div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold text-blue-900 mb-6">Envoyez-nous un message</h3>
            {submitResult && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <p className="text-green-700">{submitResult.message}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <input name="nom" required value={formData.nom} onChange={handleInputChange} placeholder="Nom complet" className="input" />
              <input name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="Email" className="input" />
              <select name="sujet" required value={formData.sujet} onChange={handleInputChange} className="input">
                <option value="">Sélectionnez un sujet</option>
                <option value="verification">Problème de vérification</option>
                <option value="demande">Question sur une demande</option>
                <option value="technique">Support technique</option>
                <option value="general">Question générale</option>
              </select>
              <textarea name="message" rows={5} required value={formData.message} onChange={handleInputChange} placeholder="Votre message" className="input resize-none" />
              <button type="submit" disabled={isSubmitting} className="w-full bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">{isSubmitting ? 'Envoi...' : <> <Send className="mr-2 h-5 w-5 inline" /> Envoyer</>}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;