/* ===================================================================
   storage.js — Capa de datos compartida de Alke Wallet
   Usa localStorage para simular un backend (persiste entre páginas).
   Se incluye en TODAS las páginas, antes que cualquier otro script.
=================================================================== */

const STORAGE_KEYS = {
  BALANCE: 'alkeWallet_balance',
  CONTACTS: 'alkeWallet_contacts',
  TRANSACTIONS: 'alkeWallet_transactions',
  SESSION: 'alkeWallet_session'
};

// Crea datos de ejemplo la primera vez que se abre la app
function initWallet() {
  if (localStorage.getItem(STORAGE_KEYS.BALANCE) === null) {
    localStorage.setItem(STORAGE_KEYS.BALANCE, '1250000');
  }
  if (localStorage.getItem(STORAGE_KEYS.CONTACTS) === null) {
    const demoContacts = [
      { name: 'Camila Soto', account: '00112233' },
      { name: 'Diego Fuentes', account: '00445566' },
      { name: 'Javiera Morales', account: '00778899' }
    ];
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(demoContacts));
  }
  if (localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) === null) {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify([]));
  }
}

/* ---------- Saldo ---------- */
function getBalance() {
  return Number(localStorage.getItem(STORAGE_KEYS.BALANCE)) || 0;
}

function setBalance(amount) {
  localStorage.setItem(STORAGE_KEYS.BALANCE, String(amount));
}

/* ---------- Contactos ---------- */
function getContacts() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACTS)) || [];
}

function addContact(contact) {
  const contacts = getContacts();
  contacts.push(contact);
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
  return contacts;
}

/* ---------- Transacciones ---------- */
function getTransactions() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) || [];
}

function addTransaction(tx) {
  const txs = getTransactions();
  txs.unshift(tx); // la más reciente primero
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txs));
  return txs;
}

/* ---------- Formato ---------- */
function formatCurrency(amount) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(amount);
}

function formatDate(isoDate) {
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  }).format(new Date(isoDate));
}

/* ---------- Sesión ---------- */
function isLoggedIn() {
  return sessionStorage.getItem(STORAGE_KEYS.SESSION) === 'active';
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

function logout() {
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  window.location.href = 'login.html';
}

initWallet();
