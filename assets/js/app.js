/* ==========================================================================
   Altavoz Medellín - Lógica Frontend (GitHub Pages Compatible)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'altavoz_medellin_inscritos_v2';

  const INITIAL_RECORDS = [
    {
      id: 1,
      nombre: 'EJEMPLO - Mateo Londoño',
      telefono: '3001112233',
      email: 'ejemplo.mateo@correo.edu.co',
      fecha_registro: '2026-12-01'
    },
    {
      id: 2,
      nombre: 'EJEMPLO - Valentina Zapata',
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

  // 3. Tabs del formulario (Simulación Local vs Google Forms)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabLocal = document.getElementById('tabLocal');
  const tabCloud = document.getElementById('tabCloud');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (tabLocal && tabCloud) {
        tabLocal.hidden = target !== 'local';
        tabCloud.hidden = target !== 'cloud';
      }
    });
  });

  // 4. Gestión de registros locales (Opción B - Simulación CSV)
  const form = document.getElementById('registroForm');
  const feedback = document.getElementById('formFeedback');
  const tableBody = document.getElementById('recordsTableBody');
  const recordsCountTitle = document.getElementById('recordsCountTitle');
  const btnDescargarCsv = document.getElementById('btnDescargarCsvLocal');
  const btnResetRecords = document.getElementById('btnResetRecords');
  const recordsSearch = document.getElementById('recordsSearch');

  const nombreInput = document.getElementById('nombre');
  const telefonoInput = document.getElementById('telefono');
  const emailInput = document.getElementById('email');

  const errorNombre = document.getElementById('errorNombre');
  const errorTelefono = document.getElementById('errorTelefono');
  const errorEmail = document.getElementById('errorEmail');

  function formatId(num) {
    return `I${String(num).padStart(3, '0')}`;
  }

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_RECORDS));
        return [...INITIAL_RECORDS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...INITIAL_RECORDS];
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

  let currentRecords = loadRecords();
  let searchQuery = '';

  function renderRecords() {
    if (!tableBody || !recordsCountTitle) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? currentRecords.filter(
          (r) =>
            r.nombre.toLowerCase().includes(q) ||
            r.telefono.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q)
        )
      : currentRecords;

    tableBody.innerHTML = '';

    if (filtered.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 5;
      td.textContent = q
        ? 'No se encontraron inscripciones que coincidan.'
        : 'No hay inscripciones de práctica registradas.';
      td.style.textAlign = 'center';
      td.style.color = '#64748b';
      tr.appendChild(td);
      tableBody.appendChild(tr);
    } else {
      filtered.forEach((rec) => {
        const tr = document.createElement('tr');

        const tdId = document.createElement('td');
        const strongId = document.createElement('strong');
        strongId.textContent = formatId(rec.id);
        tdId.appendChild(strongId);
        tr.appendChild(tdId);

        const tdNombre = document.createElement('td');
        tdNombre.textContent = rec.nombre;
        tr.appendChild(tdNombre);

        const tdContacto = document.createElement('td');
        tdContacto.textContent = `${rec.telefono} · ${rec.email}`;
        tr.appendChild(tdContacto);

        const tdEstado = document.createElement('td');
        const pill = document.createElement('span');
        pill.className = 'status-pill';
        pill.textContent = 'Guardada · aviso simulado enviado';
        tdEstado.appendChild(pill);
        tr.appendChild(tdEstado);

        const actionTd = document.createElement('td');
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-delete-row';
        delBtn.textContent = '×';
        delBtn.title = `Eliminar inscripción de ${rec.nombre}`;
        delBtn.setAttribute('aria-label', `Eliminar inscripción de ${rec.nombre}`);
        delBtn.addEventListener('click', () => {
          currentRecords = currentRecords.filter((item) => item.id !== rec.id);
          saveRecords(currentRecords);
          renderRecords();
        });
        actionTd.appendChild(delBtn);
        tr.appendChild(actionTd);

        tableBody.appendChild(tr);
      });
    }

    recordsCountTitle.textContent = `Inscripciones de práctica: ${currentRecords.length}`;
  }

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
  }

  function validateField(input, errorEl, validatorFn, errorMsg) {
    if (!input || !errorEl) return true;
    const value = input.value.trim();
    const ok = validatorFn(value);
    input.classList.toggle('is-valid', ok);
    input.classList.toggle('is-invalid', !ok);
    errorEl.textContent = ok ? '' : errorMsg;
    return ok;
  }

  const validators = {
    nombre: (v) => v.length >= 3,
    telefono: (v) => /^[0-9+\s()-]{7,15}$/.test(v),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  };

  if (nombreInput) {
    nombreInput.addEventListener('blur', () =>
      validateField(nombreInput, errorNombre, validators.nombre, 'Ingresa un nombre (mínimo 3 caracteres).')
    );
  }
  if (telefonoInput) {
    telefonoInput.addEventListener('blur', () =>
      validateField(telefonoInput, errorTelefono, validators.telefono, 'Ingresa un teléfono válido (7 a 15 dígitos).')
    );
  }
  if (emailInput) {
    emailInput.addEventListener('blur', () =>
      validateField(emailInput, errorEmail, validators.email, 'Ingresa un correo electrónico válido.')
    );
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
      [formatId(r.id), r.nombre, r.telefono, r.email, r.fecha_registro].map(escapeCsvValue).join(',')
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

  renderRecords();

  if (recordsSearch) {
    recordsSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderRecords();
    });
  }

  if (btnResetRecords) {
    btnResetRecords.addEventListener('click', () => {
      currentRecords = [];
      saveRecords(currentRecords);
      renderRecords();
      showFeedback('Práctica borrada. Puedes registrar nuevas inscripciones de prueba.', 'warning');
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const okNombre = validateField(
        nombreInput,
        errorNombre,
        validators.nombre,
        'Ingresa un nombre (mínimo 3 caracteres).'
      );
      const okTelefono = validateField(
        telefonoInput,
        errorTelefono,
        validators.telefono,
        'Ingresa un teléfono válido (7 a 15 dígitos).'
      );
      const okEmail = validateField(
        emailInput,
        errorEmail,
        validators.email,
        'Ingresa un correo electrónico válido.'
      );

      if (!okNombre || !okTelefono || !okEmail) {
        showFeedback('Por favor corrige los campos marcados antes de continuar.', 'error');
        return;
      }

      const nombre = nombreInput.value.trim();
      const telefono = telefonoInput.value.trim();
      const email = emailInput.value.trim();

      // Detección de duplicados (por correo o combinación nombre + teléfono)
      const duplicate = currentRecords.find(
        (r) =>
          r.email.toLowerCase() === email.toLowerCase() ||
          (r.nombre.toLowerCase() === nombre.toLowerCase() && r.telefono === telefono)
      );

      if (duplicate) {
        showFeedback(
          `Inscripción ${formatId(duplicate.id)} ya estaba registrada. El sistema la reconoció y no la duplicó.`,
          'warning'
        );
        return;
      }

      const nextId = currentRecords.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
      const today = new Date().toISOString().split('T')[0];

      currentRecords.push({
        id: nextId,
        nombre,
        telefono,
        email,
        fecha_registro: today
      });

      saveRecords(currentRecords);
      renderRecords();

      form.reset();
      [nombreInput, telefonoInput, emailInput].forEach((el) => {
        if (el) el.classList.remove('is-valid', 'is-invalid');
      });

      showFeedback(
        `Inscripción ${formatId(nextId)} guardada. Solo se guardó en tu navegador: esta página no envía datos a ningún servidor.`,
        'success'
      );
    });
  }

  if (btnDescargarCsv) {
    btnDescargarCsv.addEventListener('click', () => {
      downloadCsv(currentRecords);
    });
  }
})();
