// main.js
// Comportement JS minimal : navigation, formulaire factice et interactions
document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll pour les ancres (compatibilité simple)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      // Si href est juste '#' ou vide, on ignore
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Fermer le menu mobile si ouvert
        closeMobileMenu();
      }
    });
  });

  // Toggle menu mobile
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  navToggle && navToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if (mobileMenu) {
      if (expanded) {
        mobileMenu.hidden = true;
        this.setAttribute('aria-label', 'Ouvrir le menu');
      } else {
        mobileMenu.hidden = false;
        this.setAttribute('aria-label', 'Fermer le menu');
      }
    }
  });

  function closeMobileMenu(){
    if (mobileMenu && !mobileMenu.hidden) {
      mobileMenu.hidden = true;
      navToggle && navToggle.setAttribute('aria-expanded', 'false');
      navToggle && navToggle.setAttribute('aria-label', 'Ouvrir le menu');
    }
  }

  // Formulaire d'inscription (factice)
  const form = document.getElementById('signupForm');
  const confirmation = document.getElementById('confirmation');
  const closeConfirmation = document.getElementById('closeConfirmation');
  const resetBtn = document.getElementById('resetBtn');

  // Validation simple (nom + email)
  function validateForm(data) {
    const errors = {};
    if (!data.name || data.name.trim().length < 2) {
      errors.name = 'Veuillez entrer votre nom complet.';
    }
    // Email simple regex non exhaustive
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailPattern.test(data.email.trim())) {
      errors.email = 'Veuillez entrer une adresse e-mail valide.';
    }
    return errors;
  }

  form && form.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = {
      name: (form.name.value || '').trim(),
      email: (form.email.value || '').trim(),
      team: (form.team.value || '').trim()
    };

    // Nettoyage des messages d'erreur
    document.getElementById('error-name').textContent = '';
    document.getElementById('error-email').textContent = '';

    const errors = validateForm(formData);
    if (Object.keys(errors).length) {
      // Afficher erreurs près des champs
      if (errors.name) document.getElementById('error-name').textContent = errors.name;
      if (errors.email) document.getElementById('error-email').textContent = errors.email;
      return;
    }

    // Simuler enregistrement local (ex: localStorage)
    try {
      const stored = JSON.parse(localStorage.getItem('hdai_registrations') || '[]');
      stored.push({
        name: formData.name,
        email: formData.email,
        team: formData.team,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('hdai_registrations', JSON.stringify(stored));
    } catch (err) {
      // Ignore les erreurs de storage
      console.warn('LocalStorage non accessible', err);
    }

    // Afficher confirmation (factice)
    if (confirmation) {
      confirmation.hidden = false;
      confirmation.querySelector('h3') && (confirmation.querySelector('h3').textContent = 'Inscription reçue (factice)');
      // Optionnel : afficher résumé (on ne l'affiche pas pour garder la vie privée dans l'UI)
    }

    // Reset du formulaire après enregistrement
    form.reset();
  });

  // Bouton fermer confirmation
  closeConfirmation && closeConfirmation.addEventListener('click', function () {
    if (confirmation) confirmation.hidden = true;
  });

  // Réinitialiser formulaire
  resetBtn && resetBtn.addEventListener('click', function () {
    form.reset();
    document.getElementById('error-name').textContent = '';
    document.getElementById('error-email').textContent = '';
  });

});