/* ===================================================================
   navbar.js — Navegación compartida (Lección 6: jQuery)
   Se incluye en TODAS las páginas internas (menu, deposit, sendmoney,
   transactions). Demuestra manipulación del DOM con jQuery: en vez de
   repetir el <nav> en cada archivo HTML, se inyecta una sola vez aquí.
=================================================================== */

$(function () {
  // Protege la página: si no hay sesión activa, vuelve al login
  requireAuth();

  const page = window.location.pathname.split('/').pop();

  const links = [
    { href: 'menu.html', icon: 'bi-house-door', label: 'Inicio' },
    { href: 'deposit.html', icon: 'bi-piggy-bank', label: 'Depositar' },
    { href: 'sendmoney.html', icon: 'bi-send', label: 'Enviar' },
    { href: 'transactions.html', icon: 'bi-clock-history', label: 'Movimientos' }
  ];

  let linksHtml = '';
  links.forEach(link => {
    const active = page === link.href ? 'active' : '';
    linksHtml += `
      <li class="nav-item">
        <a class="nav-link ${active}" href="${link.href}">
          <i class="bi ${link.icon}"></i> ${link.label}
        </a>
      </li>`;
  });

  const navHtml = `
    <nav class="navbar navbar-expand-md alke-navbar">
      <div class="container">
        <a class="navbar-brand" href="menu.html">
          <img src="../img/logo.svg" alt="" width="28" height="28"> Alke Wallet
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#alkeNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="alkeNav">
          <ul class="navbar-nav ms-auto align-items-md-center gap-1">
            ${linksHtml}
            <li class="nav-item">
              <button id="logoutBtn" class="btn btn-sm btn-outline-light ms-md-3 mt-2 mt-md-0">
                Cerrar sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;

  // Inyección del navbar + animación de entrada (jQuery)
  $('#app-navbar').html(navHtml).hide().fadeIn(300);

  $('#logoutBtn').on('click', logout);
});
