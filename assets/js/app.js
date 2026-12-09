/* ==========================================================================
   Altavoz Medellín - Lógica Frontend (GitHub Pages Compatible)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'altavoz_medellin_inscritos_v1';

  const INITIAL_RECORDS = [
    {
      id: 1,
      nombre: 'EJEMPLO - Mateo Londoño Vargas',
      telefono: '3001112233',
      email: 'ejemplo.mateo@correo.edu.co',
      fecha_registro: '2026-12-01'
    },
    {
      id: 2,
      nombre: 'EJEMPLO - Valentina Zapata Ríos',
      telefono: '3114445566',
      email: 'ejemplo.valentina@correo.edu.co',
      fecha_registro: '2026-12-02'
    }
  ];

  // 1. Menú móvil
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Animaciones suaves al hacer scroll
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Gestión de registros locales (Opción B - CSV Local)
  const form = document.getElementById('registroForm');
  const feedback = document.getElementById('formFeedback');
  const tableBody = document.getElementById('recordsTableBody');
  const recordsCount = document.getElementById('recordsCount');
  const btnDescargarCsv = document.getElementById('btnDescargarCsvLocal');

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_RECORDS));
        return [...INITIAL_RECORDS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...INITIAL_RECORDS];
    } catch {
      return [...INITIAL_RECORDS];
    }
  }

  function saveRecords(records) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Silencioso si el navegador restringe localStorage
    }
  }

  function renderRecords(records) {
    if (!tableBody || !recordsCount) return;

    tableBody.innerHTML = '';
    records.forEach((rec) => {
      const tr = document.createElement('tr');
      [rec.id, rec.nombre, rec.telefono, rec.email, rec.fecha_registro].forEach((val) => {
        const td = document.createElement('td');
        td.textContent = String(val);
        tr.appendChild(td);
      });
      tableBody.appendChild(tr);
    });

    recordsCount.textContent = `${records.length} ${records.length === 1 ? 'registro' : 'registros'}`;
  }

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
  }

  function escapeCsvValue(value) {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function downloadCsv(records) {
    const header = 'id,nombre,telefono,email,fecha_registro';
    const rows = records.map((r) =>
      [r.id, r.nombre, r.telefono, r.email, r.fecha_registro].map(escapeCsvValue).join(',')
    );
    const csvContent = '\uFEFF' + [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'inscritos-altavoz-medellin.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  let currentRecords = loadRecords();
  renderRecords(currentRecords);

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombreInput = document.getElementById('nombre');
      const telefonoInput = document.getElementById('telefono');
      const emailInput = document.getElementById('email');

      const errorNombre = document.getElementById('errorNombre');
      const errorTelefono = document.getElementById('errorTelefono');
      const errorEmail = document.getElementById('errorEmail');

      [errorNombre, errorTelefono, errorEmail].forEach((el) => {
        if (el) el.textContent = '';
      });

      const nombre = nombreInput.value.trim();
      const telefono = telefonoInput.value.trim();
      const email = emailInput.value.trim();

      let valid = true;

      if (nombre.length < 3) {
        errorNombre.textContent = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
        valid = false;
      }

      if (!/^[0-9+\s()-]{7,15}$/.test(telefono)) {
        errorTelefono.textContent = 'Ingresa un teléfono válido (7 a 15 dígitos).';
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEmail.textContent = 'Ingresa un correo electrónico válido.';
        valid = false;
      }

      if (!valid) {
        showFeedback('Por favor corrige los campos marcados antes de continuar.', 'error');
        return;
      }

      const nextId = currentRecords.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
      const today = new Date().toISOString().split('T')[0];

      const newRecord = {
        id: nextId,
        nombre,
        telefono,
        email,
        fecha_registro: today
      };

      currentRecords.push(newRecord);
      saveRecords(currentRecords);
      renderRecords(currentRecords);

      form.reset();
      showFeedback(`¡Registro guardado con éxito para ${nombre}! Ya puedes descargar el archivo CSV actualizado.`, 'success');
    });
  }

  if (btnDescargarCsv) {
    btnDescargarCsv.addEventListener('click', () => {
      downloadCsv(currentRecords);
    });
  }
})();
