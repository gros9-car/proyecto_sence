/* ===================================================================
   menu.js — Pantalla de inicio (menu.html)
   Muestra el saldo y los últimos 3 movimientos.
=================================================================== */

$(function () {
  requireAuth();

  // ---- Saldo ----
  const balance = getBalance();
  $('#balanceAmount').text(formatCurrency(balance));

  // ---- Últimos movimientos (preview) ----
  const txs = getTransactions().slice(0, 3);
  const $list = $('#recentTx').empty();

  if (txs.length === 0) {
    $list.append('<li class="list-group-item text-muted">Aún no tienes movimientos.</li>');
  } else {
    txs.forEach(tx => {
      const isPositive = tx.type === 'deposit';
      const sign = isPositive ? '+' : '−';
      const colorClass = isPositive ? 'tx-amount--positive' : 'tx-amount--negative';
      $list.append(`
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <span><i class="bi ${isPositive ? 'bi-arrow-down-circle' : 'bi-arrow-up-circle'}"></i> ${tx.description}</span>
          <span class="${colorClass}">${sign} ${formatCurrency(tx.amount)}</span>
        </li>`);
    });
  }

  // ---- Mostrar / ocultar saldo (jQuery) ----
  $('#balanceToggle').on('click', function () {
    const $icon = $(this).find('i');
    const $amount = $('#balanceAmount');
    if ($amount.text().includes('•')) {
      $amount.text(formatCurrency(getBalance()));
      $icon.removeClass('bi-eye-slash').addClass('bi-eye');
    } else {
      $amount.text('•••••••');
      $icon.removeClass('bi-eye').addClass('bi-eye-slash');
    }
  });
});
