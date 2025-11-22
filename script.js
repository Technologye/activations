// Fonction pour générer une clé de licence Windows aléatoire
function generateWindowsKey() {
    const segments = [];
    
    for (let i = 0; i < 5; i++) {
        let segment = '';
        for (let j = 0; j < 5; j++) {
            // Génère un caractère aléatoire (lettre majuscule ou chiffre)
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
            segment += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        segments.push(segment);
    }
    
    return segments.join('-');
}

// Génère une nouvelle clé à chaque chargement de la page
window.addEventListener('DOMContentLoaded', function() {
    const licenseKeyElement = document.getElementById('licenseKey');
    const newKey = generateWindowsKey();
    licenseKeyElement.textContent = newKey;
    
    // Animation d'apparition
    licenseKeyElement.style.opacity = '0';
    licenseKeyElement.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        licenseKeyElement.style.transition = 'all 0.5s ease';
        licenseKeyElement.style.opacity = '1';
        licenseKeyElement.style.transform = 'translateY(0)';
    }, 100);
});
