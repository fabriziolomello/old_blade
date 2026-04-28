// form.js — Validación del formulario de reserva con mensajes de error inline

(function () {
  const form        = document.getElementById('reservation-form');
  const successMsg  = document.getElementById('form-success');

  if (!form) return;

  const rules = {
    name: {
      required: true,
      minLength: 2,
      message: 'Ingresá tu nombre completo (mín. 2 caracteres).',
    },
    phone: {
      required: true,
      pattern: /^[\d\s\+\-\(\)]{7,20}$/,
      message: 'Ingresá un número de teléfono válido.',
    },
    service: {
      required: true,
      message: 'Seleccioná un servicio.',
    },
    date: {
      required: true,
      custom: validateDate,
      message: 'Seleccioná una fecha a partir de hoy.',
    },
    time: {
      required: true,
      message: 'Seleccioná un horario.',
    },
  };

  function validateDate(value) {
    if (!value) return false;
    const selected = new Date(value + 'T00:00:00');
    const today    = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  }

  function getErrorEl(fieldName) {
    return form.querySelector(`[data-error="${fieldName}"]`);
  }

  function showError(fieldName, message) {
    const el = getErrorEl(fieldName);
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (el) {
      el.textContent = message;
      el.classList.add('visible');
    }
    if (input) input.classList.add('error');
  }

  function clearError(fieldName) {
    const el = getErrorEl(fieldName);
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (el) el.classList.remove('visible');
    if (input) input.classList.remove('error');
  }

  function validateField(fieldName) {
    const rule  = rules[fieldName];
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (!rule || !input) return true;

    const value = input.value.trim();

    if (rule.required && !value) {
      showError(fieldName, rule.message);
      return false;
    }

    if (rule.minLength && value.length < rule.minLength) {
      showError(fieldName, rule.message);
      return false;
    }

    if (rule.pattern && !rule.pattern.test(value)) {
      showError(fieldName, rule.message);
      return false;
    }

    if (rule.custom && !rule.custom(value)) {
      showError(fieldName, rule.message);
      return false;
    }

    clearError(fieldName);
    return true;
  }

  // Valida al perder foco (blur)
  Object.keys(rules).forEach(fieldName => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (input) {
      input.addEventListener('blur', () => validateField(fieldName));
      input.addEventListener('input', () => clearError(fieldName));
    }
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const allValid = Object.keys(rules).map(validateField).every(Boolean);

    if (!allValid) {
      // Foco en el primer error
      const firstError = form.querySelector('.form-input.error, .form-select.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simula envío exitoso (reemplazable con fetch real)
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) successMsg.classList.add('visible');
    }, 800);
  });

  // Establece fecha mínima en el input date
  const dateInput = form.querySelector('[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
})();
