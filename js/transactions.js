/* ===================================================================
   transactions.js — Pantalla de últimos movimientos (transactions.html)
   Lección 5: visualización de transacciones recientes.
   Lección 6: filtro interactivo con manipulación del DOM vía jQuery.
=================================================================== */

$(function () {
  requireAuth();

  let currentFilter = 'all';

  function render() {
    const txs = getTransactions().filter(
      tx => currentFilter === 'all' || tx.type === currentFilter
    );
    const $list = $('#txList').empty();
    const $empty = $('#emptyState');

    if (txs.length === 0) {
      $empty.removeClass('d-none');
      return;
    }
    $empty.addClass('d-none');

    txs.forEach(tx => {
      const isPositive = tx.type === 'deposit';
      const sign = isPositive ? '+' : '−';
      const colorClass = isPositive ? 'tx-amount--positive' : 'tx-amount--negative';
      $list.append(`
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <i class="bi ${isPositive ? 'bi-arrow-down-circle' : 'bi-arrow-up-circle'}"></i>
            <span class="ms-1">${tx.description}</span>
            <div class="tx-date">${formatDate(tx.date)}</div>
          </div>
          <span class="${colorClass} fw-semibold">${sign} ${formatCurrency(tx.amount)}</span>
        </li>`);
    });
  }

  render();

  // Filtro: Todos / Depósitos / Enviados
  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    currentFilter = $(this).data('filter');
    render();
  });
});
