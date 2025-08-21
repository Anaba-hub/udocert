import React, { useState, useEffect, useRef } from 'react';
import { Certificate } from '@blockcerts/cert-verifier-js';
import { Printer, LinkIcon, Download } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import QRCode from 'qrcode';

const Verify = () => {
  // ===== ÉTATS DU COMPOSANT =====
  
  // Nom du fichier uploadé (pour affichage à l'utilisateur)
  const [fileName, setFileName] = useState('');
  
  // URL saisie par l'utilisateur pour charger un certificat distant
  const [urlInput, setUrlInput] = useState('');
  
  // Résultat de la vérification du certificat (null si pas encore vérifié)
  const [result, setResult] = useState(null);
  
  // État de chargement pour afficher un spinner pendant la vérification
  const [isLoading, setIsLoading] = useState(false);
  
  // URL utilisée pour charger le certificat (pour générer le QR code)
  const [verificationUrl, setVerificationUrl] = useState('');
  
  // ===== RÉFÉRENCES DOM =====
  
  // Référence vers l'élément contenant tout le contenu PDF
  const pdfRef = useRef();
  
  // Référence vers l'élément contenant uniquement le diplôme (pour impression)
  const diplomaRef = useRef();

  // ===== FONCTION DE FORMATAGE DE DATE =====
  
  /**
   * Formate une date ISO en format français lisible
   * @param {string} dateString - Date au format ISO ou timestamp
   * @returns {string} Date formatée en français
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'Date inconnue';
    
    try {
      const date = new Date(dateString);
      
      // Vérifier si la date est valide
      if (isNaN(date.getTime())) return 'Date invalide';
      
      // Formatage en français avec options complètes
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      console.error('Erreur lors du formatage de la date:', error);
      return 'Date invalide';
    }
  };

  // ===== FONCTION DE CHARGEMENT DEPUIS URL =====
  
  /**
   * Récupère et vérifie un certificat depuis une URL distante
   * @param {string} url - L'URL du certificat JSON
   */
  const fetchCertificateFromUrl = async (url) => {
    try {
      setIsLoading(true);
      setVerificationUrl(url); // Mémoriser l'URL pour le QR code
      
      // Requête HTTP avec gestion CORS
      const res = await fetch(url, { mode: 'cors' });
      
      // Vérification du statut HTTP
      if (!res.ok) throw new Error('HTTP ' + res.status);
      
      // Parsing du JSON du certificat
      const certJson = await res.json();
      
      // Lancer la vérification du certificat
      await verifyCertificate(certJson);
      
    } catch (error) {
      // En cas d'erreur, afficher un message d'erreur avec l'URL
      setResult({ isValid: false, error: `Impossible de charger le certificat depuis : ${url}` });
    } finally {
      // Arrêter le spinner de chargement dans tous les cas
      setIsLoading(false);
    }
  };

  // ===== FONCTION DE VÉRIFICATION BLOCKCHAIN =====
  
  /**
   * Vérifie l'authenticité d'un certificat via la blockchain
   * @param {Object} certJson - Les données JSON du certificat
   */
  const verifyCertificate = async (certJson) => {
    try {
      setIsLoading(true);
      
      // Créer une instance de Certificate avec les données JSON
      const certificate = new Certificate(certJson);
      
      // Initialiser le certificat (chargement des métadonnées)
      await certificate.init();
      
      // Vérifier l'authenticité sur la blockchain
      const status = await certificate.verify();
      
      // Déterminer si le certificat est valide
      const isValid = status.status === 'success';
      
      // Récupérer les données du certificat
      const data = certificate.certificateJson;

      // Construire l'objet résultat avec toutes les informations extraites
      setResult({
        isValid,
        // Nom du bénéficiaire (avec fallbacks en cas de structure différente)
        name: data.recipient?.name || data.recipientProfile?.name || 'Nom masqué ou confidentiel',
        // Identifiant du bénéficiaire
        identity: data.recipient?.identity || 'Non spécifié',
        // Nom du diplôme/badge
        degree: data.badge?.name || 'Non spécifié',
        // Description du diplôme
        description: data.badge?.description || 'Aucune description',
        // Nom de l'institution émettrice
        issuer: data.badge?.issuer?.name || 'Inconnu',
        // Email de l'institution émettrice
        email: data.badge?.issuer?.email || 'Non disponible',
        // Date d'émission formatée
        issued: formatDate(data.issuedOn),
        // Date d'émission brute (pour les infos techniques)
        issuedRaw: data.issuedOn || 'Date inconnue',
        // ID unique du certificat
        id: data.id || 'Non disponible',
        // Hash cryptographique de la signature
        signature: data.signature?.targetHash || 'Non disponible',
        // Logo de l'institution (optionnel)
        logo: data.badge?.issuer?.image || null,
        
        // ===== NOUVELLES INFORMATIONS TECHNIQUES =====
        // Type de signature numérique
        signatureType: data.signature?.type || 'Non spécifié',
        // Profil de l'émetteur (URL ou objet)
        issuerProfile: data.badge?.issuer?.id || data.badge?.issuer?.url || 'Non disponible',
        // Clé publique de l'émetteur
        issuerPublicKey: data.signature?.creator || data.verification?.publicKey || 'Non disponible',
        // Identifiant de transaction blockchain
        transactionId: data.signature?.anchors?.[0]?.sourceId || data.transactionId || 'Non disponible',
        // Informations blockchain supplémentaires
        blockchainInfo: data.signature?.anchors?.[0] || null
      });
      
    } catch (error) {
      // En cas d'erreur de vérification, marquer comme invalide
      setResult({ isValid: false, error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  // ===== GESTION DE L'UPLOAD DE FICHIER =====
  
  /**
   * Gestionnaire du changement de fichier uploadé
   * @param {Event} e - L'événement de changement de fichier
   */
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return; // Sortir si aucun fichier sélectionné
    
    // Mémoriser le nom du fichier pour l'affichage
    setFileName(file.name);
    // Réinitialiser l'URL de vérification car c'est un upload local
    setVerificationUrl('');
    
    // Créer un lecteur de fichier pour lire le contenu JSON
    const reader = new FileReader();
    
    // Définir ce qui se passe quand le fichier est lu
    reader.onload = (event) => {
      // Parser le contenu JSON et lancer la vérification
      const certJson = JSON.parse(event.target.result);
      verifyCertificate(certJson);
    };
    
    // Lire le fichier en tant que texte
    reader.readAsText(file);
  };

  // ===== GESTION DE LA SOUMISSION D'URL =====
  
  /**
   * Gestionnaire de soumission d'URL
   */
  const handleUrlSubmit = async () => {
    if (urlInput) {
      // Nettoyer l'URL et lancer le chargement
      fetchCertificateFromUrl(urlInput.trim());
    }
  };

  // ===== FONCTION DE GÉNÉRATION DU QR CODE =====

  /**
   * Génère un QR code contenant l'URL de vérification
   * @returns {Promise<string>} Data URL de l'image QR code
   */
  const generateQRCode = async () => {
    if (!verificationUrl) return null;
    
    try {
      // Construire l'URL complète de vérification
      const qrUrl = `${window.location.origin}${window.location.pathname}?url=${encodeURIComponent(verificationUrl)}`;
      
      // Générer le QR code avec des options personnalisées
      const qrCodeDataURL = await QRCode.toDataURL(qrUrl, {
        width: 120,
        margin: 1,
        color: {
          dark: '#0A307A',  // Couleur du QR code (bleu foncé)
          light: '#FFFFFF'  // Couleur de fond (blanc)
        }
      });
      
      return qrCodeDataURL;
    } catch (error) {
      console.error('Erreur lors de la génération du QR code:', error);
      return null;
    }
  };

  // ===== FONCTION D'IMPRESSION DU DIPLÔME =====
  
  /**
   * Ouvre une fenêtre d'impression contenant uniquement le diplôme
   * (sans les informations techniques)
   */
  const handlePrintDiplomaOnly = async () => {
    // Générer le QR code si une URL de vérification existe
    const qrCodeDataURL = await generateQRCode();
    
    // Récupérer le HTML du diplôme uniquement
    let printContents = diplomaRef.current.innerHTML;
    
    // Ajouter le QR code à la fin du contenu si disponible
    if (qrCodeDataURL) {
      const qrCodeHtml = `
        <div style="margin-top: 15px; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 15px;">
          <p style="font-size: 10px; color: #6b7280; margin-bottom: 5px;">QR Code de vérification</p>
          <img src="${qrCodeDataURL}" alt="QR Code de vérification" style="width: 80px; height: 80px; margin: 0 auto;" />
          <p style="font-size: 8px; color: #9ca3af; margin-top: 5px; max-width: 250px; margin-left: auto; margin-right: auto; line-height: 1.2;">
            Scannez ce code pour vérifier l'authenticité
          </p>
        </div>
      `;
      printContents += qrCodeHtml;
    }
    
    // Créer le HTML complet pour l'impression avec styles optimisés
    const printHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Diplôme UDoCert</title>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
          <style>
            @page { 
              margin: 0.4in; 
              size: A4;
            }
            @media print {
              body { 
                margin: 0; 
                padding: 0; 
                font-size: 12pt; 
                line-height: 1.3;
                height: 100vh;
                display: flex;
                flex-direction: column;
              }
              .print-content {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
              }
              .print-footer { 
                margin-top: auto;
                text-align: center; 
                font-size: 8pt; 
                color: #666; 
                padding: 5px 0;
              }
              h1 { font-size: 18pt !important; margin-bottom: 10px !important; }
              h3 { font-size: 16pt !important; margin-bottom: 8px !important; }
              .text-xl { font-size: 14pt !important; }
              .text-2xl { font-size: 16pt !important; }
              .text-3xl { font-size: 18pt !important; }
              .mb-6 { margin-bottom: 12px !important; }
              .mb-10 { margin-bottom: 15px !important; }
              .py-10 { padding: 15px 20px !important; }
            }
          </style>
        </head>
        <body class="bg-white">
          <div class="print-content">
            ${printContents}
            <div class="print-footer">
              Imprimé sur UDoCert le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}
            </div>
          </div>
        </body>
      </html>
    `;
    
    // Ouvrir une nouvelle fenêtre pour l'impression
    const printWindow = window.open('', '_blank', 'width=900,height=700,scrollbars=yes');
    
    if (!printWindow) {
      alert('Veuillez autoriser les fenêtres pop-up pour imprimer le diplôme.');
      return;
    }
    
    // Écrire le contenu dans la fenêtre
    printWindow.document.open();
    printWindow.document.write(printHtml);
    printWindow.document.close();
    
    // Attendre le chargement complet avant d'imprimer
    printWindow.addEventListener('load', () => {
      // Délai pour s'assurer que Tailwind CSS est chargé
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        
        // Fermer la fenêtre après impression (optionnel)
        printWindow.addEventListener('afterprint', () => {
          printWindow.close();
        });
        
        // Fallback au cas où afterprint ne se déclenche pas
        setTimeout(() => {
          if (!printWindow.closed) {
            printWindow.close();
          }
        }, 3000);
        
      }, 2000);
    });
    
    // Fallback si l'événement load ne se déclenche pas
    setTimeout(() => {
      if (printWindow && !printWindow.closed) {
        try {
          printWindow.focus();
          printWindow.print();
        } catch (e) {
          console.warn('Erreur lors du lancement de l\'impression:', e);
        }
      }
    }, 3000);
  };

  // ===== FONCTION DE TÉLÉCHARGEMENT PDF =====
  
  /**
   * Génère et télécharge un PDF du diplôme
   */
  const handlePdfDownload = async () => {
    const element = diplomaRef.current;
    
    // Générer le QR code si une URL de vérification existe
    const qrCodeDataURL = await generateQRCode();
    
    // Créer un conteneur temporaire avec les informations d'impression
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = element.innerHTML;
    tempContainer.style.cssText = 'padding: 20px; box-sizing: border-box;';
    
    // Ajouter le QR code si disponible
    if (qrCodeDataURL) {
      const qrCodeDiv = document.createElement('div');
      qrCodeDiv.style.cssText = 'margin-top: 20px; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 15px;';
      qrCodeDiv.innerHTML = `
        <p style="font-size: 11px; color: #6b7280; margin-bottom: 8px;">QR Code de vérification</p>
        <img src="${qrCodeDataURL}" alt="QR Code de vérification" style="width: 100px; height: 100px; margin: 0 auto;" />
        <p style="font-size: 9px; color: #9ca3af; margin-top: 8px; max-width: 280px; margin-left: auto; margin-right: auto;">
          Scannez ce code pour vérifier l'authenticité de ce certificat en ligne
        </p>
      `;
      tempContainer.appendChild(qrCodeDiv);
    }
    
    // Ajouter les informations d'impression au conteneur temporaire
    const printInfo = document.createElement('div');
    printInfo.style.cssText = 'margin-top: 20px; margin-bottom: 10px; text-align: center; font-size: 10px; color: #666; padding: 8px;';
    printInfo.textContent = `Téléchargé sur UDoCert le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}`;
    tempContainer.appendChild(printInfo);
    
    // Configuration html2pdf avec marges optimisées
    html2pdf().set({
      margin: [0.6, 0.5, 0.6, 0.5], // top, left, bottom, right (en pouces)
      filename: 'diplome-udocert.pdf',
      html2canvas: { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        scrollX: 0,
        scrollY: 0
      },
      jsPDF: { 
        unit: 'in', 
        format: 'a4', 
        orientation: 'portrait',
        compress: true
      }
    }).from(tempContainer).save();
  };

  // ===== EFFET D'INITIALISATION =====
  
  /**
   * Effect hook qui s'exécute au montage du composant
   * Vérifie s'il y a une URL dans les paramètres GET de la page
   */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const certUrl = params.get('url');
    
    if (certUrl) {
      // Construire l'URL complète si nécessaire
      const fullUrl = certUrl.startsWith('http') ? certUrl : `${window.location.origin}${certUrl}`;
      
      // Pré-remplir le champ URL et lancer la vérification
      setUrlInput(fullUrl);
      fetchCertificateFromUrl(fullUrl);
    }
  }, []); // Dépendances vides = exécution unique au montage

  // ===== RENDU DU COMPOSANT =====
  
  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* En-tête de la page */}
        <h2 className="text-4xl font-bold text-[#0A307A] mb-4">Vérification de diplôme</h2>
        <p className="text-gray-700 mb-6">Importez un certificat ou saisissez un lien pour l'afficher.</p>

        {/* Conteneur principal */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          
          {/* SECTION : Saisie d'URL */}
          <div className="mb-6 flex flex-col md:flex-row items-center gap-2">
            <input
              type="text"
              placeholder="Lien du certificat (.json)"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-grow border border-gray-300 px-3 py-2 rounded-md text-sm"
            />
            <button
              onClick={handleUrlSubmit}
              className="flex items-center px-4 py-2 bg-[#00C109] text-white rounded hover:bg-green-700 text-sm"
            >
              <LinkIcon className="h-4 w-4 mr-1" /> Vérifier
            </button>
          </div>

          {/* SECTION : Upload de fichier */}
          <input 
            type="file" 
            accept=".json" 
            onChange={handleFileChange} 
            className="mb-6 text-sm print:hidden" 
          />
          
          {/* Affichage du nom de fichier sélectionné */}
          {fileName && (
            <p className="text-sm text-gray-500 mb-6">
              Fichier : <strong>{fileName}</strong>
            </p>
          )}
          
          {/* Indicateur de chargement */}
          {isLoading && (
            <p className="text-[#0A307A] font-medium text-md">⏳ Vérification en cours...</p>
          )}

          {/* SECTION : Affichage du résultat - CERTIFICAT VALIDE */}
          {result && result.isValid && !isLoading && (
            <div className="mt-6 text-left" ref={pdfRef}>
              
              {/* Boutons d'export (masqués à l'impression) */}
              <div className="flex justify-end gap-4 mb-4 print:hidden">
                <button 
                  onClick={handlePdfDownload} 
                  className="flex items-center bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
                >
                  <Download className="h-5 w-5 mr-2" /> Télécharger PDF
                </button>
                <button 
                  onClick={handlePrintDiplomaOnly} 
                  className="flex items-center bg-[#0A307A] text-white px-4 py-2 rounded hover:bg-blue-800"
                >
                  <Printer className="h-5 w-5 mr-2" /> Imprimer Diplôme
                </button>
              </div>

              {/* PAGE 1 - Diplôme formaté - Optimisé pour une page */}
              <div ref={diplomaRef}>
                <div className="bg-gradient-to-br from-white to-blue-50 border-4 border-[#00C109] shadow-inner px-6 py-6 rounded-xl text-center print:break-after-page">
                  
                  {/* Logo de l'institution (si disponible) */}
                  {result.logo && (
                    <img 
                      src={result.logo} 
                      alt="Logo de l'émetteur" 
                      className="mx-auto w-16 h-16 object-contain mb-4" 
                    />
                  )}
                  
                  {/* Nom de l'institution émettrice */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{result.issuer}</h3>
                  <p className="text-xs text-gray-600 italic mb-4">{result.email}</p>
                  
                  {/* Titre du diplôme */}
                  <h1 className="text-3xl font-extrabold text-[#0A307A] underline decoration-[#00C109] mb-4">
                    {result.degree}
                  </h1>
                  
                  {/* Section bénéficiaire */}
                  <p className="text-lg text-gray-800 mb-1">Ce certificat est décerné à :</p>
                  <p className="text-xl font-semibold text-gray-900 mb-4">{result.name}</p>
                  
                  {/* Description du diplôme */}
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">{result.description}</p>
                  
                  {/* Date d'émission */}
                  <p className="text-sm text-gray-500 mb-6">Émis le : <strong>{result.issued}</strong></p>
                  
                  {/* Section signature/certification */}
                  <div className="mt-6 text-right pr-6">
                    <p className="text-xs text-gray-500 italic">Délivré par :</p>
                    <p className="font-semibold text-gray-800 text-sm">{result.issuer}</p>
                    <p className="text-xs text-gray-500">{result.email}</p>
                  </div>
                </div>
              </div>

              {/* PAGE 2 - Informations techniques (debug/vérification) */}
              <div className="bg-white border border-gray-300 rounded-lg px-6 py-8 shadow-md text-left mt-10">
                <h3 className="text-xl font-semibold text-[#0A307A] mb-4 border-b pb-2">
                  🔍 Informations techniques
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Colonne 1 */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Date d'émission</p>
                      <p className="text-sm font-mono text-gray-800">{result.issuedRaw}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Émetteur</p>
                      <p className="text-sm text-gray-800">{result.issuer}</p>
                      <p className="text-xs text-gray-600">{result.email}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Type de signature numérique</p>
                      <p className="text-sm font-mono text-gray-800">{result.signatureType}</p>
                    </div>
                  </div>

                  {/* Colonne 2 */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Profil de l'émetteur</p>
                      <p className="text-sm font-mono text-gray-800 break-all">{result.issuerProfile}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Clé publique de l'émetteur</p>
                      <p className="text-sm font-mono text-gray-800 break-all">{result.issuerPublicKey}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Identifiant de transaction</p>
                      <p className="text-sm font-mono text-gray-800 break-all">{result.transactionId}</p>
                    </div>
                  </div>
                </div>

                {/* Informations supplémentaires en bas */}
                <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Identifiant du certificat</p>
                    <p className="text-sm font-mono text-gray-800 break-all">{result.id}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Hash de signature</p>
                    <p className="text-sm font-mono text-gray-800 break-all">{result.signature}</p>
                  </div>

                  {result.blockchainInfo && (
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Informations blockchain</p>
                      <pre className="text-xs bg-gray-50 p-2 rounded mt-1 overflow-x-auto">
                        {JSON.stringify(result.blockchainInfo, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SECTION : Affichage du résultat - ERREUR/ÉCHEC */}
          {result && !result.isValid && !isLoading && (
            <div className="text-center text-red-700 font-semibold text-md mt-6">
              ❌ Erreur de vérification.
              <p className="text-sm text-red-600 mt-2">{result.error}</p>
              {/* Afficher l'URL qui a échoué pour le debug */}
              {verificationUrl && (
                <p className="text-sm text-gray-500 mt-1">
                  URL fournie : <code>{verificationUrl}</code>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verify;