# Alke Wallet — Proyecto Front-end (Módulo 2)

Wallet digital simulada, construida con **HTML + CSS + JavaScript + Bootstrap + jQuery**, sin backend real: los datos (saldo, contactos, transacciones) se guardan en `localStorage` del navegador para que persistan entre pantallas.

## Cómo ejecutarlo

1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión **Live Server** (si no la tienes).
3. Clic derecho sobre `index.html` → **Open with Live Server**.
   - También puedes abrir directamente `html/login.html`.
4. Inicia sesión con las credenciales de demo:
   - **Correo:** `usuario@alkewallet.com`
   - **Contraseña:** `Alke2024`

> No se usa backend: el "login" valida contra un usuario fijo definido en `js/auth.js`, tal como pide la consigna ("simular" un envío/recepción de fondos).

## Estructura de carpetas

```
PROYECTO_SENCE/
├── index.html              → Entrada principal, redirige a html/login.html
├── css/
│   └── styles.css          → Sistema de diseño completo (variables, tipografía, componentes)
├── docs/
│   └── README.md           → Este archivo
├── html/
│   ├── login.html          → Inicio de sesión
│   ├── menu.html           → Menú principal / saldo / accesos rápidos
│   ├── deposit.html        → Depósito de fondos
│   ├── sendmoney.html      → Envío de dinero + gestión de contactos
│   └── transactions.html   → Historial de movimientos
├── img/
│   ├── logo.svg
│   └── empty-transactions.svg
└── js/
    ├── storage.js          → Capa de datos (localStorage): saldo, contactos, transacciones, sesión
    ├── auth.js             → Validación de credenciales (login)
    ├── navbar.js           → Inyecta el navbar compartido + protege rutas (requireAuth)
    ├── menu.js             → Lógica de menu.html
    ├── deposit.js          → Lógica de deposit.html
    ├── sendmoney.js        → Lógica de sendmoney.html (autocompletar, modal, transferencia)
    └── transactions.js     → Lógica de transactions.html (filtros)
```

## Mapeo con las lecciones del módulo

| Lección | Dónde está resuelta |
|---|---|
| 1. Estructura general / index.html / flujo de navegación | `index.html`, carpetas del proyecto |
| 2. HTML semántico, formularios con validación | Todas las páginas en `html/`, atributos `required`, `type="email"` |
| 3. CSS, responsive, paleta/tipografía fintech | `css/styles.css` |
| 4. Bootstrap (formularios, navbar, modales) | Clases `form-control`, `navbar`, `.modal` en las páginas |
| 5. JavaScript: validar login, gestionar saldo, depósito, transferencia | `js/auth.js`, `js/storage.js`, `js/deposit.js`, `js/sendmoney.js` |
| 6. jQuery: efectos, autocompletar, saldo dinámico | `js/navbar.js`, `js/menu.js`, `js/sendmoney.js` (jQuery UI autocomplete) |
| 7. Git y GitHub | Pendiente de tu parte: `git init`, commits y push del proyecto ya resuelto |

## Notas

- El sistema de diseño usa una paleta tinta/teal + acento ámbar y tipografías Sora / Inter / IBM Plex Mono (vía Google Fonts).
- El "elemento distintivo" visual es el efecto de **cartas apiladas** (`.balance-card__stack`, `.auth-card__stack`) como guiño literal a una billetera.
- Si quieres reiniciar los datos de prueba (saldo, contactos, historial), abre la consola del navegador y ejecuta: `localStorage.clear()` y recarga.
