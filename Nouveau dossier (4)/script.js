// Attente du chargement complet du document HTML
document.addEventListener('DOMContentLoaded', () => {
    
    const formRecours = document.getElementById('formRecours');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const sidebarMenu = document.getElementById('sidebarMenu');

    // Gestion de l'ouverture/fermeture du menu Hamburger sur mobile
    if (hamburgerBtn && sidebarMenu) {
        hamburgerBtn.addEventListener('click', () => {
            // Alterne la classe 'open' pour afficher/masquer le menu coulissant
            sidebarMenu.classList.toggle('open');
            hamburgerBtn.classList.toggle('open');
        });

        // Fermer le menu si l'utilisateur clique sur une option du menu
        const menuItems = sidebarMenu.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                sidebarMenu.classList.remove('open');
                hamburgerBtn.classList.remove('open');
            });
        });
    }

    // Écoute de l'événement de soumission pour valider et traiter les données
    formRecours.addEventListener('submit', (event) => {
        // Empêcher le rechargement par défaut de la page
        event.preventDefault();

        // Récupération des différents champs du formulaire
        const nom = document.getElementById('nom').value.trim();
        const matricule = document.getElementById('matricule').value.trim();
        const faculte = document.getElementById('faculte').value.trim();
        const cours = document.getElementById('cours').value.trim();
        const travailManque = document.getElementById('travailManque').value;
        const motif = document.getElementById('motif').value.trim();
        const preuveInput = document.getElementById('preuve');
        
        // Récupération des détails de la pièce jointe
        let nomFichierPreuve = "Aucun fichier importé";
        if (preuveInput.files.length > 0) {
            nomFichierPreuve = preuveInput.files[0].name;
        }

        // Création de l'objet contenant toutes les données saisies
        const dossierRecours = {
            nom,
            matricule,
            faculte,
            cours,
            travailManque,
            motif,
            preuve: nomFichierPreuve,
            dateCreation: new Date().toLocaleString('fr-FR')
        };

        // Affichage temporaire dans la console de développement pour validation
        console.log("Nouveau dossier de recours soumis (v2) :", dossierRecours);

        // Message de confirmation à destination de l'étudiant
        alert(`Merci ${nom} (Matricule: ${matricule}). Votre demande de recours pour le cours de "${cours}" a bien été enregistrée.`);

        // Réinitialisation complète du formulaire après un envoi réussi
        formRecours.reset();
        
        // Forcer la valeur par défaut de la faculté après réinitialisation
        document.getElementById('faculte').value = "Droit";
    });
});
