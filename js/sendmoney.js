/* ===================================================================
   sendmoney.js — Pantalla de enviar dinero (sendmoney.html)
   Lección 5: función para simular una transferencia.
   Lección 6: autocompletar contacto (jQuery UI) + saldo dinámico.
=================================================================== */

$(function () {
  requireAuth();

  let contacts = getContacts();
  $('#sendBalance').text(formatCurrency(getBalance()));

  // Pinta los chips de contactos frecuentes
  function renderContactList() {
    const $list = $('#contactList').empty();
    contacts.forEach(c => {
      $list.append(`
        <button type="button" class="btn btn-outline-secondary btn-sm contact-chip"
                data-account="${c.account}" data-name="${c.name}">
          <i class="bi bi-person-circle"></i> ${c.name}
        </button>`);
    });
  }
  renderContactList();

  // Autocompletar con jQuery UI (Lección 6)
  $('#recipientInput').autocomplete({
    source: function (request, response) {
      const term = request.term.toLowerCase();
      response(
        contacts
          .filter(c => c.name.toLowerCase().includes(term))
          .map(c => c.name)
      );
    },
    select: function (event, ui) {
      const found = contacts.find(c => c.name === ui.item.value);
      $('#recipientAccount').val(found ? found.account : '');
    }
  });

  // Click en un chip de contacto: rellena el formulario
  $(document).on('click', '.contact-chip', function () {
    $('#recipientInput').val($(this).data('name'));
    $('#recipientAccount').val($(this).data('account'));
  });

  // Agregar nuevo contacto (modal)
  $('#newContactForm').on('submit', function (event) {
    event.preventDefault();
    const name = $('#contactName').val().trim();
    const account = $('#contactAccount').val().trim();
    if (!name || !account) return;

    contacts = addContact({ name, account });
    renderContactList();

    const modalEl = document.getElementById('newContactModal');
    bootstrap.Modal.getInstance(modalEl)?.hide();
    this.reset();
  });

  // Función para simular una transferencia
  document.getElementById('sendForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const account = document.getElementById('recipientAccount').value;
    const name = document.getElementById('recipientInput').value.trim();
    const amount = Number(document.getElementById('sendAmount').value);
    const $alert = $('#sendAlert');

    if (!account) {
      $alert.removeClass('d-none alert-success').addClass('alert-danger')
        .text('Selecciona un contacto de la lista o agrégalo como nuevo.').show();
      return;
    }
    if (!amount || amount <= 0) {
      $alert.removeClass('d-none alert-success').addClass('alert-danger')
        .text('Ingresa un monto válido mayor a 0.').show();
      return;
    }
    if (amount > getBalance()) {
      $alert.removeClass('d-none alert-success').addClass('alert-danger')
        .text('No tienes saldo suficiente para esta transferencia.').show();
      return;
    }

    const newBalance = getBalance() - amount;
    setBalance(newBalance);

    addTransaction({
      type: 'send',
      amount: amount,
      description: `Envío a ${name}`,
      date: new Date().toISOString()
    });

    // Saldo dinámico (jQuery)
    $('#sendBalance').fadeOut(150, function () {
      $(this).text(formatCurrency(newBalance)).fadeIn(150);
    });

    $alert.removeClass('d-none alert-danger').addClass('alert-success')
      .text(`Enviaste ${formatCurrency(amount)} a ${name}.`).show();

    this.reset();
    document.getElementById('recipientAccount').value = '';
  });
});
