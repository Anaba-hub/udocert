#!/bin/bash

# --- CONFIGURATION ---
LOCAL_BUILD_DIR="./build"
REMOTE_USER="ubuntu"
REMOTE_HOST="ec2-13-61-157-202.eu-north-1.compute.amazonaws.com"
REMOTE_DIR="/var/www/udocert"
KEY_PATH="~/.ssh/cle-ec2-test.pem"
BACKUP_NAME="udocert-backup-$(date +%Y%m%d-%H%M%S)"
SSH="ssh -i $KEY_PATH"

# --- 1. COMPILATION ---
echo "🛠️  Compilation du build React..."
npm run build || { echo '❌ Build React échoué.'; exit 1; }

# --- 2. SAUVEGARDE SUR EC2 ---
echo "📦 Sauvegarde de l'ancien dossier distant..."
$SSH $REMOTE_USER@$REMOTE_HOST "sudo p -r $REMOTE_DIR /var/www/$BACKUP_NAME" || { echo '❌ Sauvegarde échouée.'; exit 1; }

# --- 3. SYNCHRONISATION ---
echo "🔁 Synchronisation avec rsync (avec suppression des anciens fichiers)..."
rsync -avz --delete -e "$SSH" $LOCAL_BUILD_DIR/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR || { echo '❌ rsync échoué.'; exit 1; }

# --- 4. FIN ---
echo "✅ Déploiement terminé avec succès !"
echo "📂 Sauvegarde disponible sur le serveur : /var/www/$BACKUP_NAME"

