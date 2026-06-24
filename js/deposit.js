/* ===================================================================
   deposit.js — Pantalla de depósito (deposit.html)
   Lección 5: evento "Realizar depósito" + función para gestionar saldo.
   Lección 6: actualización dinámica del saldo y mensajes con jQuery.
=================================================================== */

$(function () {
  requireAuth();
  $('#currentBalance').text(formatCurrency(getBalance()));

  // Chips de montos rápidos
  $('.quick-amount').on('click', function () {
    $('#amount').val($(this).data('amount'));
  });

  // Evento principal: Realizar depósito
  document.getElementById('depositForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const amountInput = document.getElementById('amount');
    const amount = Number(amountInput.value);
    const $alert = $('#depositAlert');

    if (!amount || amount <= 0) {
      $alert.removeClass('d-none alert-success').addClass('alert-danger')
        .text('Ingresa un monto válido mayor a 0.').show();
      return;
    }

    // Función para gestionar el saldo
    const newBalance = getBalance() + amount;
    setBalance(newBalance);

    addTransaction({
      type: 'deposit',
      amount: amount,
      description: 'Depósito',
      date: new Date().toISOString()
    });

    // Actualización dinámica del saldo en pantalla (jQuery)
    $('#currentBalance').fadeOut(150, function () {
      $(this).text(formatCurrency(newBalance)).fadeIn(150);
    });

    $alert.removeClass('d-none alert-danger').addClass('alert-success')
      .text(`Depositaste ${formatCurrency(amount)} exitosamente.`).show();

    amountInput.value = '';
  });
});
