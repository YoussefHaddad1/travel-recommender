/* ===== JS/APP.JS ===== */

// ===== Recommendation Database =====
const recommendations = {
    beach_thailand: {
        title: '🏖️ Îles de Phuket, Thaïlande',
        description: 'Découvrez les magnifiques plages de Phuket avec ses eaux turquoise cristallines. Phuket est célèbre pour ses plages de sable blanc, ses récifs coralliens colorés et la vie nocturne vibrante. Parfait pour la détente et les sports aquatiques.',
        image1: 'images/beach_phuket1.jpg',
        image2: 'images/beach_phuket2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Phuket+Beach+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Phuket+Beach+2'
    },
    beach_indonesia: {
        title: '🏝️ Îles de Bali, Indonésie',
        description: 'Les plages paradisiaques de Bali vous offrent une expérience inoubliable. Sable blanc, palmiers ondulants et couchers de soleil spectaculaires. Bali combine plages de rêve avec une culture riche et des temples anciens.',
        image1: 'images/beach_bali1.jpg',
        image2: 'images/beach_bali2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Bali+Beach+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Bali+Beach+2'
    },
    beach_brazil: {
        title: '🌊 Copacabana, Brésil',
        description: 'La célèbre plage de Copacabana à Rio de Janeiro est l\'une des plus iconiques du monde. Avec ses 4 km de sable fin, ses vagues parfaites et l\'atmosphère brésilienne vibrante, c\'est le paradis pour les amateurs de plage.',
        image1: 'images/beach_brazil1.jpg',
        image2: 'images/beach_brazil2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Copacabana+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Copacabana+2'
    },
    temple_thailand: {
        title: '🏛️ Temple Wat Arun, Thaïlande',
        description: 'Le temple Wat Arun (Temple de l\'Aube) à Bangkok est un chef-d\'œuvre de l\'architecture khmer. Ses spires ornées et ses détails impressionnants se reflètent magnifiquement dans le Chao Phraya. Un incontournable pour les amateurs d\'histoire et d\'architecture.',
        image1: 'images/temple_thailand1.jpg',
        image2: 'images/temple_thailand2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Wat+Arun+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Wat+Arun+2'
    },
    temple_japan: {
        title: '⛩️ Temple Kinkaku-ji, Japon',
        description: 'Le magnifique Temple Kinkaku-ji (Pavillon d\'Or) à Kyoto est couvert de feuilles d\'or véritable et reflété dans un miroir d\'eau parfait. C\'est un symbole d\'harmonie et de beauté bouddhiste, offrant une expérience spirituelle et esthétique unique.',
        image1: 'images/temple_japan1.jpg',
        image2: 'images/temple_japan2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Kinkaku-ji+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Kinkaku-ji+2'
    },
    nature_newzealand: {
        title: '🏔️ Nouvelle-Zélande',
        description: 'La Nouvelle-Zélande est un paradis naturel avec des paysages spectaculaires. Des montagnes majestueuses du Milford Sound aux forêts luxuriantes du Fiordland, découvrez une nature sauvage et préservée. Idéale pour les randonnées et l\'aventure en plein air.',
        image1: 'images/nature_nz1.jpg',
        image2: 'images/nature_nz2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=New+Zealand+1',
        fallback2: 'https://via.placeholder.com/400x300?text=New+Zealand+2'
    },
    nature_brazil: {
        title: '🌿 Forêt Amazonienne, Brésil',
        description: 'L\'Amazonie brésilienne est la plus grande forêt tropicale du monde, abritant une biodiversité extraordinaire. Naviguez sur le fleuve Amazone, découvrez la faune sauvage et imprégnez-vous de la magie de la nature vierge. Une aventure écologique inoubliable.',
        image1: 'images/nature_amazon1.jpg',
        image2: 'images/nature_amazon2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Amazon+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Amazon+2'
    },
    city_france: {
        title: '🗼 Paris, France',
        description: 'Paris, la Ville Lumière, est la capitale de l\'amour et de l\'art. Visitez la Tour Eiffel, le Louvre, Notre-Dame et les charmantes rues pavées. Dégustez la gastronomie française, imprégnez-vous de la culture, et vivez l\'expérience parisienne inimitable.',
        image1: 'images/city_paris1.jpg',
        image2: 'images/city_paris2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Paris+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Paris+2'
    },
    city_japan: {
        title: '🏮 Tokyo, Japon',
        description: 'Tokyo, la métropole dynamique du Japon, mélange tradition et modernité. Des temples anciens aux gratte-ciels futuristes, du chaos du Shibuya Crossing aux jardins zen tranquilles. Une ville vibrant d\'énergie, de technologie et de culture fascinante.',
        image1: 'images/city_tokyo1.jpg',
        image2: 'images/city_tokyo2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Tokyo+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Tokyo+2'
    },
    city_thailand: {
        title: '🏙️ Bangkok, Thaïlande',
        description: 'Bangkok, la vibrante capitale thaïlandaise, offre une fusion unique de modernité et de tradition. Visitez les temples dorés, explorez les marchés flottants, goûtez la cuisine thaïlandaise authentique. Bangkok est le cœur battant du Siam avec une ambiance incomparable.',
        image1: 'images/city_bangkok1.jpg',
        image2: 'images/city_bangkok2.jpg',
        fallback1: 'https://via.placeholder.com/400x300?text=Bangkok+1',
        fallback2: 'https://via.placeholder.com/400x300?text=Bangkok+2'
    }
};

/**
 * ===== FONCTION : Obtenir une Recommandation =====
 * Récupère la valeur du type de voyage et du pays sélectionnés
 * Affiche la recommandation correspondante dynamiquement
 */
function getRecommendation() {
    // Récupérer les sélections de l'utilisateur
    const travelType = document.getElementById('travelType').value;
    const country = document.getElementById('country').value;

    // Valider que les deux champs sont remplis
    if (!travelType || !country) {
        alert('⚠️ Veuillez sélectionner à la fois un type de voyage et un pays.');
        return;
    }

    // Créer la clé pour accéder à la recommandation
    const recommendationKey = `${travelType}_${country}`;

    // Vérifier si la recommandation existe
    if (!recommendations[recommendationKey]) {
        alert('❌ Désolé, cette combinaison n\'a pas de recommandation. Essayez une autre sélection.');
        return;
    }

    // Récupérer les données de recommandation
    const rec = recommendations[recommendationKey];

    // Afficher la recommandation
    displayRecommendation(rec);
}

/**
 * ===== FONCTION : Afficher la Recommandation =====
 * Met à jour le DOM avec les données de recommandation
 */
function displayRecommendation(rec) {
    // Récupérer l'élément résultat
    const resultDiv = document.getElementById('recommendationResult');

    // Mettre à jour le contenu
    document.getElementById('recTitle').textContent = rec.title;
    document.getElementById('recDescription').textContent = rec.description;
    
    // Ajouter les images avec fallback si l'image ne charge pas
    const img1 = document.getElementById('recImage1');
    const img2 = document.getElementById('recImage2');
    
    img1.src = rec.image1;
    img1.onerror = function() { this.src = rec.fallback1; };
    
    img2.src = rec.image2;
    img2.onerror = function() { this.src = rec.fallback2; };

    // Afficher le résultat (enlever la classe hidden)
    resultDiv.classList.remove('hidden');

    // Faire défiler jusqu'au résultat
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * ===== FONCTION : Valider le Formulaire de Contact =====
 * Valide les données du formulaire et affiche un message de confirmation
 */
function submitContact(event) {
    // Empêcher l'envoi par défaut du formulaire
    event.preventDefault();

    // Récupérer les valeurs du formulaire
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Réinitialiser les messages d'erreur
    clearErrorMessages();

    // Valider les données
    let isValid = true;

    // Valider le nom
    if (!name || name.length < 2) {
        showError('nameError', 'Veuillez entrer un nom valide (au moins 2 caractères).');
        isValid = false;
    }

    // Valider l'email
    if (!validateEmail(email)) {
        showError('emailError', 'Veuillez entrer une adresse email valide.');
        isValid = false;
    }

    // Valider le message
    if (!message || message.length < 10) {
        showError('messageError', 'Veuillez entrer un message valide (au moins 10 caractères).');
        isValid = false;
    }

    // Si valide, afficher la confirmation et réinitialiser le formulaire
    if (isValid) {
        // Afficher le message de succès
        const successDiv = document.getElementById('successMessage');
        successDiv.classList.remove('hidden');

        // Afficher une alerte de confirmation
        alert(`✓ Merci ${name}!\n\nVotre message a été reçu avec succès.\nNous vous répondrons à ${email} dans les 24 heures.`);

        // Réinitialiser le formulaire
        document.getElementById('contactForm').reset();

        // Masquer le message de succès après 5 secondes
        setTimeout(() => {
            successDiv.classList.add('hidden');
        }, 5000);
    }
}

/**
 * ===== FONCTION : Valider l'Email =====
 * Valide le format d'une adresse email
 */
function validateEmail(email) {
    // Expression régulière pour valider un email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * ===== FONCTION : Afficher un Message d'Erreur =====
 * Affiche un message d'erreur pour un champ spécifique
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

/**
 * ===== FONCTION : Effacer les Messages d'Erreur =====
 * Réinitialise tous les messages d'erreur
 */
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

/**
 * ===== FONCTION : Initialiser l'Application =====
 * Initialise les event listeners et prépare l'application
 */
function initializeApp() {
    // Ajouter un event listener pour le bouton de recommandation
    const getRecBtn = document.querySelector('button[onclick="getRecommendation()"]');
    if (getRecBtn) {
        getRecBtn.addEventListener('click', getRecommendation);
    }

    // Ajouter les validations en temps réel
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.trim().length < 2) {
                showError('nameError', 'Le nom doit contenir au moins 2 caractères.');
            } else {
                showError('nameError', '');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (!validateEmail(this.value.trim())) {
                showError('emailError', 'Veuillez entrer une adresse email valide.');
            } else {
                showError('emailError', '');
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            if (this.value.trim().length < 10) {
                showError('messageError', 'Le message doit contenir au moins 10 caractères.');
            } else {
                showError('messageError', '');
            }
        });
    }

    console.log('✓ Application Voyage Découverte initialisée avec succès!');
}

// ===== Exécution au chargement de la page =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});
