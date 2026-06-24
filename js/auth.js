/* ===================================================================
   auth.js — Validación de credenciales (Lección 5: Bases de JavaScript)
   Se usa SOLO en html/login.html
=================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Usuario de demostración (en un caso real esto vendría del backend)
  const DEMO_USER = {
    email: 'usuario@alkewallet.com',
    password: 'Alke2024'
  };

  const form = document.getElementById('loginForm');
  const alertBox = document.getElementById('loginAlert');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    // Validación HTML5 nativa (required, type="email", etc.)
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      sessionStorage.setItem('alkeWallet_session', 'active');
      window.location.href = 'menu.html';
    } else {
      alertBox.textContent = 'Correo o contraseña incorrectos. Intenta nuevamente.';
      alertBox.classList.remove('d-none');
    }
  });
});
